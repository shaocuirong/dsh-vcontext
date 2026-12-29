import test from 'node:test';
import assert from 'node:assert/strict';
import { describeRequestOriginals, describeRequestWindow } from '../adapter/request-window.mjs';

test('请求窗口字节守恒，工具结果保留在请求页内', () => {
  const serialized = JSON.stringify({ messages: [
    { role: 'system', content: '约束' }, { role: 'user', content: '问题' },
    { role: 'assistant', content: [{ type: 'tool-call', id: 'x' }] },
    { role: 'tool', toolCallId: 'x', content: '结果🙂' },
    { role: 'user', content: '继续' },
  ], tools: [{ name: 'read' }] });
  const view = describeRequestWindow(serialized);
  assert.equal(view.pages.length, 3);
  assert.equal(view.pages[1].message_count, 3);
  assert.equal(view.total, Buffer.byteLength(serialized));
  assert.equal(view.pages.reduce((s, p) => s + p.bytes, 0) + view.tools_bytes + view.other_bytes, view.total);
  assert.equal(view.delivery, 'unknown');
});

test('请求目录和正文节选有界，超限内容计入未展开部分', () => {
  const messages = Array.from({ length: 150 }, () => ({ role: 'user', content: '🙂'.repeat(4000) }));
  const view = describeRequestWindow(JSON.stringify({ messages, tools: [] }));
  assert.equal(view.pages.length, 128);
  assert.equal(view.truncated, true);
  assert.ok(view.pages.reduce((s, p) => s + Array.from(p.preview).length, 0) <= 32768);
  assert.ok(view.other_bytes > 0);
});

test('预览预算公平分给每个请求页，工具定义另设节选且不重复计字节', () => {
  const messages = [
    { role: 'system', content: '宿主约束'.repeat(500) },
    ...Array.from({ length: 150 }, (_, index) => ({ role: 'user', content: `第${index}页正文🙂`.repeat(80) })),
  ];
  const tools = [{ name: 'read', description: '读取文件并返回有界正文'.repeat(24), parameters: { type: 'object', properties: { path: { type: 'string' } } } }];
  const serialized = JSON.stringify({ messages, tools });
  const view = describeRequestWindow(serialized);
  assert.equal(view.pages.length, 128);
  assert.equal(view.truncated, true);
  const lengths = view.pages.map(page => Array.from(page.preview).length);
  assert.ok(lengths.every(length => length > 0));
  assert.equal(new Set(lengths).size, 1, '所有完整请求页获得相同预览配额');
  assert.ok(view.pages.reduce((sum, page) => sum + Array.from(page.preview).length, 0) <= 32768);
  assert.ok(view.tool_page);
  assert.equal(view.tool_page.id, 'request-tools');
  assert.equal(view.tool_page.kind, 'tools');
  assert.equal(view.tool_page.title, '工具定义');
  assert.equal(view.tool_page.bytes, view.tools_bytes);
  assert.equal(view.tool_page.bytes, Buffer.byteLength(JSON.stringify(tools), 'utf8'));
  assert.ok(Array.from(view.tool_page.preview).length > 0);
  assert.equal(view.tool_page.truncated, true);
  assert.ok(Array.from(view.tool_page.excerpt).length <= 120);
  assert.match(view.tool_page.excerpt, /read/);
  assert.ok(!view.pages.some(page => page.id === 'request-tools'));
  assert.equal(view.pages.reduce((sum, page) => sum + page.bytes, 0) + view.tools_bytes + view.other_bytes, view.total);
  for (const page of view.pages) {
    assert.ok(Array.from(page.excerpt).length > 0 && Array.from(page.excerpt).length <= 120);
    assert.ok(!('content' in page));
  }
  assert.match(view.pages.at(-1).excerpt, /第/);
  const noTools = describeRequestWindow(JSON.stringify({ messages: [{ role: 'user', content: '仅消息' }], tools: [] }));
  assert.equal('tool_page' in noTools, false);
  assert.equal(noTools.pages.length, 1);
  assert.match(noTools.pages[0].excerpt, /仅消息/);
});

test('完整脱敏原文保留页尾与工具全文，但排除凭据和重放封套', () => {
  const messages = [
    { role: 'system', content: '约束', apiKey: 'SECRET_KEY', authorization: 'SECRET_AUTH', headers: { cookie: 'SECRET_COOKIE' } },
    { role: 'user', content: '问题', source: { replayState: 'SECRET_REPLAY_STATE', replay: 'SECRET_REPLAY' } },
    { role: 'assistant', content: '回复', apiKey: 'SECRET_NESTED_KEY' },
    { role: 'user', content: `${'尾'.repeat(4000)}尾部完整内容🙂TAIL_MARKER` },
  ];
  const tools = [{ name: 'read', description: '读取文件', headers: { authorization: 'SECRET_TOOL_HEADER' }, apiKey: 'SECRET_TOOL_KEY' }];
  const serialized = JSON.stringify({ messages, tools });
  const view = describeRequestWindow(serialized);
  const originals = describeRequestOriginals(serialized);
  assert.equal(originals.length, view.pages.length + 1);
  for (const [index, page] of view.pages.entries()) {
    const original = originals[index];
    assert.equal(original.id, page.id);
    assert.equal(original.kind, page.kind);
    assert.equal(original.title, page.title);
    assert.equal(original.bytes, page.bytes);
    assert.equal(original.content_hash, page.content_hash);
    assert.ok(original.content.startsWith('[{"role":'));
    assert.ok(original.content.endsWith('}]'));
    assert.equal(JSON.parse(original.content).length, page.message_count);
  }
  const last = originals.find(original => original.id === view.pages.at(-1).id);
  assert.match(last.content, /TAIL_MARKER/);
  assert.match(last.content, /尾部完整内容🙂/);
  const toolOriginal = originals.at(-1);
  assert.equal(toolOriginal.id, 'request-tools');
  assert.equal(toolOriginal.kind, 'tools');
  assert.equal(toolOriginal.title, '工具定义');
  assert.equal(toolOriginal.bytes, view.tool_page.bytes);
  assert.equal(toolOriginal.content_hash, view.tool_page.content_hash);
  assert.deepEqual(JSON.parse(toolOriginal.content).map(tool => tool.name), ['read']);
  assert.match(toolOriginal.content, /读取文件/);
  const visible = JSON.stringify({ view, originals });
  assert.doesNotMatch(visible, /SECRET_KEY|SECRET_AUTH|SECRET_COOKIE|SECRET_REPLAY|SECRET_NESTED_KEY|SECRET_TOOL_HEADER|SECRET_TOOL_KEY/);
  assert.doesNotMatch(JSON.stringify(view), /TAIL_MARKER|尾部完整内容🙂/);
});
