import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createPreferences, normalizePrefs, createHooks } from '../client/runtime.js';

function renderer() {
  const slots = []; let cursor = 0, pending = [], dirty = false;
  const React = {
    createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
    useState(initial) { const i = cursor++; if (!slots[i]) slots[i] = { value: typeof initial === 'function' ? initial() : initial }; return [slots[i].value, next => { const value = typeof next === 'function' ? next(slots[i].value) : next; if (!Object.is(value, slots[i].value)) { slots[i].value = value; dirty = true; } }]; },
    useRef(initial) { const i = cursor++; return slots[i] ?? (slots[i] = { current: initial }); },
    useEffect(effect, dependencies) { const i = cursor++, old = slots[i]; if (!old || dependencies.some((v, n) => !Object.is(old.deps[n], v))) { pending.push(() => { old?.cleanup?.(); slots[i] = { deps: dependencies, cleanup: effect() }; }); } },
  };
  async function render(component) { let tree; for (let count = 0; count < 20; count++) { cursor = 0; dirty = false; pending = []; tree = component(); for (const effect of pending) effect(); await new Promise(resolve => setTimeout(resolve, 0)); if (!dirty) return tree; } throw new Error('render did not settle'); }
  return { React, render };
}
function expand(node) { while (typeof node?.type === 'function') node = node.type(node.props); return node; }
function all(node) { node = expand(node); if (node == null || node === false) return []; if (Array.isArray(node)) return node.flatMap(all); if (typeof node !== 'object') return [node]; return [node, ...(node.props.children ?? []).flatMap(all)]; }
function text(node) { return all(node).filter(value => typeof value === 'string' || typeof value === 'number').join(' '); }
function find(node, predicate) { return all(node).find(value => value && typeof value === 'object' && predicate(value)); }
async function load(React) {
  let definition;
  const window = { crypto: { randomUUID: () => 'request-fixture' }, localStorage: { getItem: () => null, setItem() {} }, __ModuleLoader__: { load: value => { definition = value; } } };
  new Function('window', await readFile(new URL('../lib/client.js', import.meta.url), 'utf8'))(window);
  assert.equal(definition.id, 'dsh-virtual-context');
  return definition.factory(name => { assert.equal(name, 'react'); return React; });
}

test('偏好兼容已有保存值，限制范围并报告持久化失败', () => {
  const store = createPreferences({ getItem: () => JSON.stringify({ schema: 2, enabled: false, events: 99999 }), setItem() { throw new Error('denied'); } });
  assert.equal(store.get().enabled, false); assert.equal(store.get().events, 2000);
  assert.equal(store.save({ enabled: true }), false); assert.equal(store.get().enabled, true);
  assert.equal(normalizePrefs({ refreshMs: 1 }).refreshMs, 1000);
});

test('宿主五个插槽注册和生命周期清理', async () => {
  const r = renderer(), client = await load(r.React), names = [], effects = [];
  client.apply({ get: () => ({ inject: (_name, callback) => callback(), register: (options) => { names.push(options.name); return () => {}; } }), effect: callback => effects.push(callback()) });
  assert.equal(names.length, 5); assert.ok(names.includes('conversation.view')); assert.ok(names.includes('settings.section'));
  assert.ok(effects.every(effect => typeof effect === 'function'));
});

test('请求切换时不展示前一会话的数据，刷新失败保留旧数据并标注', async () => {
  const r = renderer(), hooks = createHooks(r.React); let failure = false, url = '/one';
  globalThis.fetch = async address => { if (failure) throw new Error('offline'); return { ok: true, json: async () => ({ ok: true, address }) }; };
  let state = await r.render(() => hooks.useQuery(url)); assert.equal(state.data.address, '/one');
  failure = true; state.refresh(); state = await r.render(() => hooks.useQuery(url)); assert.equal(state.data.address, '/one'); assert.match(state.error, /offline/);
  url = '/two'; state = await r.render(() => hooks.useQuery(url)); assert.equal(state.data, undefined); assert.match(state.error, /offline/);
});

test('提交互斥且不自动重试，未知失败后的显式重试保留请求身份', async () => {
  const r = renderer(), hooks = createHooks(r.React), calls = []; let failure = true;
  globalThis.fetch = async (_url, init) => { calls.push(JSON.parse(init.body)); if (failure) throw new Error('lost'); return { ok: true, json: async () => ({ ok: true }) }; };
  let state = await r.render(() => hooks.useCommand());
  await state.execute('/save', { value: 1, request_id: 'first' }); state = await r.render(() => hooks.useCommand());
  assert.equal(calls.length, 1); assert.match(state.error, /未确认/);
  failure = false; await state.execute('/save', { value: 1, request_id: 'second' });
  assert.equal(calls[1].request_id, 'first');
});

test('实际窗口展开请求页，捕获与成功交付分别表达', async () => {
  const r = renderer(), client = await load(r.React);
  const live = { last_request: { bytes: 100, window: { pages: [{ id: 'p', kind: 'history', title: '请求页', bytes: 80, preview: '正文证据', message_count: 2 }], tools_bytes: 10, other_bytes: 10 } } };
  let tree = await r.render(() => client.ContextCanvas({ live }));
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick();
  tree = await r.render(() => client.ContextCanvas({ live }));
  find(tree, n => n.type === 'button' && n.props.title === '请求页').props.onClick();
  tree = await r.render(() => client.ContextCanvas({ live }));
  assert.match(text(tree), /正文证据/); assert.match(text(tree), /捕获不等于交付成功/);
  assert.equal(all(tree).filter(n => n?.props?.className === 'cv-map-shell').length, 1);
  const grid = find(tree, n => n.props.className === 'cv-canvas-grid');
  assert.deepEqual(grid.props.children.map(n => n.type), ['section', 'aside']);
  const map = find(tree, n => n.props.className === 'cv-map-shell');
  assert.equal(map.props.children[0].props.className, 'cv-map-used');
});

test('低占用窗口默认展开分类，容量条保留真实比例并可切回完整窗口', async () => {
  const r = renderer(), client = await load(r.React);
  const live = { last_request: { meter: { composition: { total: 100, system: 20, tools: 30, user: 50 }, pressure: { window: 1000 } } } };
  const render = () => client.ContextCanvas({ live });
  let tree = await r.render(render);
  assert.equal(find(tree, n => n.props.className === 'cv-map-used').props.style.width, '100%');
  const meter = find(tree, n => n.props.role === 'meter');
  assert.equal(meter.props['aria-valuenow'], 100); assert.equal(meter.props['aria-valuemax'], 1000);
  assert.match(text(tree), /已用 10.0%/); assert.match(text(tree), /可用 90.0%/);
  find(tree, n => n.type === 'button' && text(n) === '查看完整窗口').props.onClick(); tree = await r.render(render);
  assert.equal(find(tree, n => n.props.className === 'cv-map-used').props.style.width, '10%');
});

test('统一页查看固定版本并按真实偏移翻页，正文标签按哈希比较', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => { calls.push(String(address)); const offset = Number(new URL(String(address), 'http://localhost').searchParams.get('offset')); return { ok: true, json: async () => ({ ok: true, result: { content: offset ? '后段' : '前段', offset, next_offset: offset + 3, total_chars: 6, has_more: offset === 0 } }) }; };
  let pages = [{ id: 'a'.repeat(32), version: 3, title: '甲页', bytes: 12, content_hash: 'a'.repeat(64) }];
  const render = () => client.ContextCanvas({ sessionId: 's', pages, initialMode: 'virtual' });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '基准：最近成功请求').props.onClick();
  pages = [{ ...pages[0], content_hash: 'b'.repeat(64) }]; tree = await r.render(render); assert.match(text(tree), /内容变更/);
  find(tree, n => n.type === 'button' && n.props.title === '甲页').props.onClick(); tree = await r.render(render); assert.match(text(tree), /前段/); assert.match(calls[0], /version=3/);
  find(tree, n => n.type === 'button' && text(n) === '下一段').props.onClick(); tree = await r.render(render); assert.match(text(tree), /后段/); assert.match(calls[1], /offset=3/);
});

test('重复工具标题显示来源序号，大小未知的页仍可从列表选择读取', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => { calls.push(String(address)); return { ok: true, json: async () => ({ ok: true, result: { content: '固定来源正文', has_more: false } }) }; };
  const pages = [10, 11].map(seq => ({ id: 'history-' + seq, source_type: 'history', source_seq: seq,
    source_ref: `vctx://history/${'a'.repeat(16)}/${seq}`, title: 'vctx', bytes: seq === 10 ? 100 : null }));
  const render = () => client.ContextCanvas({ sessionId: 's', pages, initialMode: 'virtual' });
  let tree = await r.render(render);
  assert.match(text(tree), /vctx · #10/);
  assert.equal(all(tree).filter(n => n?.props?.className === 'cv-tile').length, 1);
  find(tree, n => n.type === 'button' && text(n) === '页面列表 ☷').props.onClick();
  tree = await r.render(render);
  const row = all(tree).find(n => n?.props?.className === 'cv-page-row' && text(n).includes('#11'));
  assert.ok(row); row.props.onClick(); tree = await r.render(render);
  assert.match(text(tree), /固定来源正文/); assert.match(decodeURIComponent(calls[0]), /history\/aaaaaaaaaaaaaaaa\/11/);
});

test('虚拟上下文按驻留层显示插件页类别，检查器标签一致，无层历史页保持原逻辑', async () => {
  const r = renderer(), client = await load(r.React);
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ ok: true, result: { content: '固定来源正文', has_more: false } }) });
  const pages = [
    { id: 'page-core', kind: 'page', source_type: 'plugin', tier: 'core', title: '核心目标', bytes: 10, injection: 'unknown' },
    { id: 'page-working', kind: 'page', source_type: 'plugin', tier: 'working', title: '当前工作', bytes: 20, injection: 'unknown' },
    { id: 'page-archive', kind: 'page', source_type: 'plugin', tier: 'archive', title: '旧归档', bytes: 30, injection: 'unknown' },
    { id: 'page-history', kind: 'page', source_type: 'history', title: '无层历史', bytes: 40, injection: 'unknown' },
  ];
  const render = () => client.ContextCanvas({ sessionId: 's', pages, initialMode: 'virtual' });
  let tree = await r.render(render);
  for (const [title, label] of [['核心目标', '核心页'], ['当前工作', '工作页'], ['旧归档', '归档页'], ['无层历史', '历史归档']]) {
    const tile = find(tree, n => n.type === 'button' && n.props.title === title);
    assert.ok(tile, `缺少页面块 ${title}`);
    assert.equal(text(find(tile, n => n.props.className === 'cv-tile-subtitle')), label);
    tile.props.onClick(); tree = await r.render(render);
    const body = find(find(tree, n => n.type === 'aside'), n => n.props.className === 'cv-inspector-body');
    assert.ok(body, `缺少检查器 ${title}`);
    assert.equal(text(find(body, n => n.props.className === 'cv-label')), label);
    const meta = find(body, n => n.props.className === 'cv-inspector-meta');
    assert.ok(meta.props.children.map(row => text(row)).includes(`来源 ${label}`), `检查器来源应为 ${label}`);
  }
});

test('实际请求页通过 request-page 读取完整原文并复用分段翻页与切换重置', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push({ path: url.pathname, params });
    if (params.page === 'request-page-0') {
      if (params.offset === '10') return { ok: true, json: async () => ({ ok: true, result: { content: '完整尾部证据', offset: 10, next_offset: 16, total_chars: 16, has_more: false, content_hash: 'a'.repeat(64), bytes: 120 } }) };
      return { ok: true, json: async () => ({ ok: true, result: { content: '完整开头-预览外正文', offset: 0, next_offset: 10, total_chars: 16, has_more: true, content_hash: 'a'.repeat(64), bytes: 120 } }) };
    }
    return { ok: true, json: async () => ({ ok: true, result: { content: '第二页完整原文', offset: 0, next_offset: 8, total_chars: 8, has_more: false, content_hash: 'b'.repeat(64), bytes: 80 } }) };
  };
  const pages = [
    { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 120, preview: '预览开头', excerpt: '瓦片摘录', truncated: true, content_hash: 'a'.repeat(64) },
    { id: 'request-page-1', kind: 'history', title: '请求页 2', bytes: 80, preview: '第二页预览', excerpt: '第二页摘录', truncated: false, content_hash: 'b'.repeat(64) },
  ];
  const live = { last_request: { capture_id: 'cap-1', originals_available: true, fingerprint: 'fp-1', bytes: 200, window: { pages, tools_bytes: 0, other_bytes: 0 } } };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick();
  tree = await r.render(render);
  const firstTile = find(tree, n => n.type === 'button' && n.props.title === '请求页 1');
  assert.equal(text(find(firstTile, n => n.props.className === 'cv-tile-preview')), '瓦片摘录');
  firstTile.props.onClick(); tree = await r.render(render);
  const inspector = () => find(tree, n => n.type === 'aside');
  assert.equal(calls[0].path, '/vctx/request-page');
  assert.deepEqual(calls[0].params, { session: 'sess-1', capture: 'cap-1', page: 'request-page-0', offset: '0' });
  assert.match(text(inspector()), /完整开头-预览外正文/);
  assert.match(text(inspector()), /第 1 段 · 后续可读/);
  find(tree, n => n.type === 'button' && text(n) === '下一段').props.onClick(); tree = await r.render(render);
  assert.equal(calls.length, 2);
  assert.equal(calls[1].params.offset, '10');
  assert.match(text(inspector()), /完整尾部证据/);
  assert.match(text(inspector()), /第 2 段 · 已读至末尾/);
  assert.equal(find(tree, n => n.type === 'button' && text(n) === '下一段').props.disabled, true);
  find(tree, n => n.type === 'button' && text(n) === '上一段').props.onClick(); tree = await r.render(render);
  assert.equal(calls.length, 3);
  assert.equal(calls[2].params.offset, '0');
  assert.match(text(inspector()), /完整开头-预览外正文/);
  find(tree, n => n.type === 'button' && text(n) === '下一段').props.onClick(); tree = await r.render(render);
  assert.equal(calls.length, 4);
  assert.equal(calls[3].params.offset, '10');
  find(tree, n => n.type === 'button' && n.props.title === '请求页 2').props.onClick(); tree = await r.render(render);
  assert.equal(calls.length, 5);
  assert.equal(calls[4].params.page, 'request-page-1');
  assert.equal(calls[4].params.offset, '0');
  assert.match(text(inspector()), /第二页完整原文/);
  assert.match(text(inspector()), /第 1 段 · 已读至末尾/);
  assert.equal(find(tree, n => n.type === 'button' && text(n) === '上一段').props.disabled, true);
  assert.equal(find(tree, n => n.type === 'button' && text(n) === '下一段').props.disabled, true);
});

test('实际请求原文加载期间先显示有界预览，完成后显示完整原文', async () => {
  const r = renderer(), client = await load(r.React);
  let resolveFetch;
  globalThis.fetch = () => new Promise(resolve => { resolveFetch = resolve; });
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '加载中的有界预览', excerpt: '摘录', truncated: true, content_hash: 'a'.repeat(64) };
  const live = { last_request: { capture_id: 'cap-load', originals_available: true, fingerprint: 'fp', window: { pages: [page] } } };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  let body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /加载中的有界预览/);
  assert.match(text(body), /正在读取完整原文/);
  resolveFetch({ ok: true, json: async () => ({ ok: true, result: { content: '已加载完整原文', offset: 0, next_offset: 8, has_more: false, total_chars: 8 } }) });
  await new Promise(resolve => setTimeout(resolve, 0));
  tree = await r.render(render);
  body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /已加载完整原文/);
  assert.doesNotMatch(text(body), /加载中的有界预览/);
});

test('实际请求页在 originals_available=false 时回退有界节选并标注不可用', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => { calls.push(String(address)); throw new Error('不应请求原文'); };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '有界预览节选正文', excerpt: '瓦片摘录', truncated: true, content_hash: 'a'.repeat(64) };
  const live = { last_request: { capture_id: 'cap-1', originals_available: false, fingerprint: 'fp', window: { pages: [page] } } };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  let body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /原文快照超出内存保留\/不可用/);
  assert.match(text(body), /有界预览节选正文/);
  assert.equal(calls.length, 0);
  assert.equal(all(body).some(n => n.type === 'button' && text(n) === '下一段'), false);
  find(tree, n => n.type === 'button' && text(n) === '实际注入').props.onClick(); tree = await r.render(render);
  body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /有界预览节选正文/);
  assert.match(text(body), /原文快照超出内存保留\/不可用/);
  assert.equal(calls.length, 0);
});

test('实际请求原文读取失败时回退有界节选并标注不可用', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => { calls.push(String(address)); throw new Error('snapshot gone'); };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '失败时的有界节选', excerpt: '摘录', truncated: true, content_hash: 'a'.repeat(64) };
  const live = { last_request: { capture_id: 'cap-fail', originals_available: true, fingerprint: 'fp', window: { pages: [page] } } };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /原文快照超出内存保留\/不可用/);
  assert.match(text(body), /失败时的有界节选/);
  assert.match(text(body), /snapshot gone/);
  assert.equal(calls.length, 1);
  assert.match(calls[0], /\/vctx\/request-page\?/);
});

test('实际窗口工具定义独立成页并读取完整原文，不混入历史请求页', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  const toolPage = { id: 'request-tools', kind: 'tools', title: '工具定义', bytes: 80, preview: '工具预览', excerpt: '工具摘录', truncated: true, content_hash: 'c'.repeat(64) };
  const historyPage = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 100, preview: '历史预览', excerpt: '历史摘录', truncated: false, content_hash: 'a'.repeat(64) };
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push({ path: url.pathname, params });
    const content = params.page === 'request-tools' ? '{"tools":[{"name":"vctx"}]}' : '历史完整原文';
    return { ok: true, json: async () => ({ ok: true, result: { content, offset: 0, next_offset: content.length, total_chars: content.length, has_more: false } }) };
  };
  const live = {
    last_request: { capture_id: 'cap-tool', originals_available: true, fingerprint: 'fp-new', window: { pages: [historyPage], tool_page: toolPage, tools_bytes: 80, other_bytes: 0 } },
    last_successful_request: { capture_id: 'cap-base', originals_available: true, fingerprint: 'fp-base', window: { pages: [historyPage], tool_page: { ...toolPage }, tools_bytes: 80 } },
  };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '工具定义').props.onClick(); tree = await r.render(render);
  let map = find(tree, n => n.props.className === 'cv-map-shell');
  assert.equal(all(map).filter(n => n.props?.className === 'cv-tile').length, 1);
  const tile = find(map, n => n.type === 'button' && n.props.title === '工具定义');
  assert.ok(tile);
  assert.equal(text(find(tile, n => n.props.className === 'cv-tile-preview')), '工具摘录');
  tile.props.onClick(); tree = await r.render(render);
  assert.equal(calls[0].path, '/vctx/request-page');
  assert.equal(calls[0].params.page, 'request-tools');
  assert.equal(calls[0].params.capture, 'cap-tool');
  let body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /"name":"vctx"/);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /内容一致/);
  assert.doesNotMatch(text(body), /新收入/);
  find(tree, n => n.type === 'button' && text(n) === '全部窗口').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  map = find(tree, n => n.props.className === 'cv-map-shell');
  assert.equal(all(map).filter(n => n.props?.className === 'cv-tile').length, 1);
  assert.equal(text(find(map, n => n.props.className === 'cv-tile-subtitle')), '捕获请求');
  assert.match(text(map), /请求页 1/);
  assert.doesNotMatch(text(map), /工具摘录/);
});

test('实际注入页签展示同一完整原文当前段并注明载荷与窗口交付边界', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push(params);
    if (params.offset === '7') return { ok: true, json: async () => ({ ok: true, result: { content: '载荷第二段尾部', offset: 7, next_offset: 14, has_more: false, total_chars: 14 } }) };
    return { ok: true, json: async () => ({ ok: true, result: { content: '完整载荷第一段', offset: 0, next_offset: 7, has_more: true, total_chars: 14 } }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '仅预览开头', excerpt: '摘录', truncated: true, content_hash: 'd'.repeat(64) };
  const live = { last_request: { capture_id: 'cap-inj', originals_available: true, fingerprint: 'fp', window: { pages: [page] } } };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  assert.match(text(find(tree, n => n.props.className === 'cv-inspector-body')), /完整载荷第一段/);
  find(tree, n => n.type === 'button' && text(n) === '实际注入').props.onClick(); tree = await r.render(render);
  let body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /完整载荷第一段/);
  assert.match(text(body), /捕获时发往模型的实际请求载荷/);
  assert.match(text(body), /成功交付以窗口结束为准/);
  assert.doesNotMatch(text(body), /这是捕获请求中的原文表示/);
  assert.equal(calls.length, 1);
  find(tree, n => n.type === 'button' && text(n) === '下一段').props.onClick(); tree = await r.render(render);
  assert.equal(calls.length, 2);
  assert.equal(calls[1].offset, '7');
  body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /载荷第二段尾部/);
  assert.doesNotMatch(text(body), /完整载荷第一段/);
  assert.match(text(body), /捕获时发往模型的实际请求载荷/);
});

test('实际请求变化对比同哈希直接说明一致，不读取基准原文', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push(params);
    return { ok: true, json: async () => ({ ok: true, result: { content: '同哈希原文内容', offset: 0, next_offset: 7, has_more: false, total_chars: 7 } }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '预览', excerpt: '摘录', truncated: false, content_hash: 'e'.repeat(64) };
  const live = {
    last_request: { capture_id: 'cap-new', originals_available: true, fingerprint: 'fp-new', window: { pages: [page] } },
    last_successful_request: { capture_id: 'cap-base', originals_available: true, fingerprint: 'fp-base', window: { pages: [{ ...page }] } },
  };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /内容一致/);
  assert.match(text(body), /哈希相同/);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].capture, 'cap-new');
  assert.equal(calls.every(c => c.capture === 'cap-new'), true);
});

test('实际请求变化对比全量读取两侧原文并输出 pretty-print 简单前后缀差异', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  const current = JSON.stringify({ keep: '相同前缀', changed: '新值', keepAfter: '相同后缀' });
  const baseline = JSON.stringify({ keep: '相同前缀', changed: '旧值', keepAfter: '相同后缀' });
  const segment = (textValue, offset) => {
    const points = Array.from(textValue), end = Math.min(points.length, offset + 9);
    return { content: points.slice(offset, end).join(''), offset, next_offset: end, total_chars: points.length, has_more: end < points.length };
  };
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push(params);
    const result = segment(params.capture === 'cap-base' ? baseline : current, Number(params.offset));
    result.content_hash = params.capture === 'cap-base' ? 'b'.repeat(64) : 'a'.repeat(64);
    return { ok: true, json: async () => ({ ok: true, result }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 120, preview: '预览', excerpt: '摘录', truncated: false, content_hash: 'a'.repeat(64) };
  const live = {
    last_request: { capture_id: 'cap-new', originals_available: true, fingerprint: 'fp-new', window: { pages: [page] } },
    last_successful_request: { capture_id: 'cap-base', originals_available: true, fingerprint: 'fp-base', window: { pages: [{ ...page, content_hash: 'b'.repeat(64) }] } },
  };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  const shown = text(body);
  assert.match(shown, /按行对比/);
  assert.match(shown, /@@ -3,1 \+3,1 @@/);
  assert.match(shown, /-  "changed": "旧值",/);
  assert.match(shown, /\+  "changed": "新值",/);
  assert.doesNotMatch(shown, /-  "keep":/);
  assert.doesNotMatch(shown, /\+  "keepAfter":/);
  assert.ok(calls.some(c => c.capture === 'cap-base' && c.offset === '0'));
  assert.ok(calls.some(c => c.capture === 'cap-base' && c.offset !== '0'));
  assert.ok(calls.some(c => c.capture === 'cap-new' && c.offset !== '0'));
});

test('实际请求变化对比在基准无此页时标为新收入', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push(params);
    return { ok: true, json: async () => ({ ok: true, result: { content: '新增页面原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '预览', excerpt: '摘录', truncated: false, content_hash: 'a'.repeat(64) };
  const oldPage = { id: 'request-page-9', kind: 'history', title: '旧页', bytes: 20, preview: '旧', excerpt: '旧', truncated: false, content_hash: 'z'.repeat(64) };
  const live = {
    last_request: { capture_id: 'cap-new', originals_available: true, fingerprint: 'fp-new', window: { pages: [page] } },
    last_successful_request: { capture_id: 'cap-base', originals_available: true, fingerprint: 'fp-base', window: { pages: [oldPage] } },
  };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /新收入/);
  assert.match(text(body), /基准请求窗口中没有此页/);
  assert.equal(calls.every(c => c.capture !== 'cap-base'), true);
});

test('实际请求变化对比无基准时明确说明原因', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => {
    calls.push(String(address));
    return { ok: true, json: async () => ({ ok: true, result: { content: '当前原文', offset: 0, next_offset: 4, has_more: false, total_chars: 4 } }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '预览', excerpt: '摘录', truncated: false, content_hash: 'a'.repeat(64) };
  const live = { last_request: { capture_id: 'cap-new', originals_available: true, fingerprint: 'fp-new', window: { pages: [page] } } };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /无基准/);
  assert.match(text(body), /暂无成功交付的请求可用于对比/);
  assert.equal(calls.length, 1);
  assert.equal(calls[0], '/vctx/request-page?session=sess-1&capture=cap-new&page=request-page-0&offset=0');
});

test('实际请求变化对比在原文不可用时明确说明原因', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push(params);
    return { ok: true, json: async () => ({ ok: true, result: { content: '当前捕获原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '预览', excerpt: '摘录', truncated: false, content_hash: 'a'.repeat(64) };
  const live = {
    last_request: { capture_id: 'cap-new', originals_available: true, fingerprint: 'fp-new', window: { pages: [page] } },
    last_successful_request: { capture_id: 'cap-base', originals_available: false, fingerprint: 'fp-base', window: { pages: [{ ...page, content_hash: 'b'.repeat(64) }] } },
  };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /原文不可用/);
  assert.match(text(body), /原文快照超出内存保留\/不可用/);
  assert.match(text(body), /基准捕获/);
  assert.equal(calls.every(c => c.capture !== 'cap-base'), true);
});

test('实际请求变化对比读取基准原文失败时明确说明不可用', async () => {
  const r = renderer(), client = await load(r.React), calls = [];
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams); calls.push(params);
    if (params.capture === 'cap-base') throw new Error('baseline snapshot gone');
    return { ok: true, json: async () => ({ ok: true, result: { content: '当前捕获原文', offset: 0, next_offset: 6, has_more: false, total_chars: 6 } }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '预览', excerpt: '摘录', truncated: false, content_hash: 'a'.repeat(64) };
  const live = {
    last_request: { capture_id: 'cap-new', originals_available: true, fingerprint: 'fp-new', window: { pages: [page] } },
    last_successful_request: { capture_id: 'cap-base', originals_available: true, fingerprint: 'fp-base', window: { pages: [{ ...page, content_hash: 'b'.repeat(64) }] } },
  };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /原文不可用/);
  assert.match(text(body), /baseline snapshot gone/);
  assert.ok(calls.some(c => c.capture === 'cap-base'));
});

test('实际请求变化对比对超长差异有界展示并标注截断', async () => {
  const r = renderer(), client = await load(r.React);
  const make = tag => JSON.stringify(Object.fromEntries(Array.from({ length: 260 }, (_, index) => ['k' + index, tag + '-' + index])));
  const current = make('new'), baseline = make('old');
  globalThis.fetch = async address => {
    const url = new URL(String(address), 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const content = params.capture === 'cap-base' ? baseline : current;
    return { ok: true, json: async () => ({ ok: true, result: { content, offset: 0, next_offset: content.length, has_more: false, total_chars: content.length } }) };
  };
  const page = { id: 'request-page-0', kind: 'history', title: '请求页 1', bytes: 90, preview: '预览', excerpt: '摘录', truncated: false, content_hash: 'a'.repeat(64) };
  const live = {
    last_request: { capture_id: 'cap-new', originals_available: true, fingerprint: 'fp-new', window: { pages: [page] } },
    last_successful_request: { capture_id: 'cap-base', originals_available: true, fingerprint: 'fp-base', window: { pages: [{ ...page, content_hash: 'b'.repeat(64) }] } },
  };
  const render = () => client.ContextCanvas({ sessionId: 'sess-1', live });
  let tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '历史与工具结果').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && n.props.title === '请求页 1').props.onClick(); tree = await r.render(render);
  find(tree, n => n.type === 'button' && text(n) === '变化对比').props.onClick(); tree = await r.render(render);
  const body = find(tree, n => n.props.className === 'cv-inspector-body');
  assert.match(text(body), /截断/);
  const lines = all(body).filter(n => typeof n?.props?.className === 'string' && n.props.className.split(' ').includes('cv-diff-line'));
  assert.ok(lines.length > 1);
  assert.ok(lines.length <= 201);
});
