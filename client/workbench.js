import { renderCanvas } from './canvas-view.js';
import { layoutTiles } from './tiles.js';
import { windowMeter } from './window-meter.js';

const forms = { raw: '原文', reference: '引用', summary: '摘要', absent: '未注入', unknown: '注入未知' };
const colors = { raw: 'var(--cv-raw)', reference: 'var(--cv-reference)', summary: 'var(--cv-summary)', unknown: 'var(--cv-history)', absent: 'var(--cv-soft)' };
const tierNames = { core: '核心页', working: '工作页', archive: '归档页' };
const sourceName = page => page.type === 'request' ? '捕获请求' : page.type === 'category' ? '窗口分类' : page.kind === 'resource' ? '项目资源' : page.source_type === 'history' ? '历史归档' : page.source_type === 'result' ? '工具结果' : page.source_type && page.source_type !== 'plugin' ? '工作页' : Object.hasOwn(tierNames, page.tier) ? tierNames[page.tier] : '工作页';
const pageTitle = page => {
  const fullTitle = page.title || page.path || sourceName(page);
  const title = Array.from(fullTitle).length > 40 ? Array.from(fullTitle).slice(0, 40).join('') + '…' : fullTitle;
  const seq = page.source_seq ?? /^vctx:\/\/history\/[a-f0-9]+\/(\d+)$/u.exec(page.source_ref ?? '')?.[1];
  return seq !== undefined ? title + ' · #' + seq : title;
};
const requestPages = request => {
  const pages = Array.isArray(request?.window?.pages) ? request.window.pages : [];
  const tool = request?.window?.tool_page;
  return tool && typeof tool === 'object' && !Array.isArray(tool) && Object.keys(tool).length > 0 ? [...pages, tool] : pages;
};
const boundedPreview = page => {
  const raw = typeof page?.preview === 'string' && page.preview ? page.preview : typeof page?.excerpt === 'string' ? page.excerpt : '';
  return Array.from(raw).slice(0, 32768).join('');
};
const ORIGINAL_UNAVAILABLE = '原文快照超出内存保留/不可用';
const DIFF_CHAR_LIMIT = 200000, DIFF_LINE_LIMIT = 200, DIFF_LINE_CHARS = 2000;
const prettyText = value => {
  try { return JSON.stringify(JSON.parse(value), null, 2); } catch { return value; }
};
function unifiedLineDiff(before, after) {
  const oldLines = prettyText(before).replace(/\r\n?/gu, '\n').split('\n');
  const newLines = prettyText(after).replace(/\r\n?/gu, '\n').split('\n');
  let prefix = 0;
  while (prefix < oldLines.length && prefix < newLines.length && oldLines[prefix] === newLines[prefix]) prefix++;
  let suffix = 0;
  while (suffix < oldLines.length - prefix && suffix < newLines.length - prefix && oldLines[oldLines.length - 1 - suffix] === newLines[newLines.length - 1 - suffix]) suffix++;
  const removed = oldLines.slice(prefix, oldLines.length - suffix);
  const added = newLines.slice(prefix, newLines.length - suffix);
  if (!removed.length && !added.length) return { lines: [], removed: 0, added: 0, truncated: false };
  let truncated = false;
  const clip = line => {
    const points = Array.from(line);
    if (points.length <= DIFF_LINE_CHARS) return line;
    truncated = true;
    return points.slice(0, DIFF_LINE_CHARS).join('') + '…';
  };
  const entries = [
    ...removed.map(line => ({ kind: '-', text: '-' + clip(line) })),
    ...added.map(line => ({ kind: '+', text: '+' + clip(line) })),
  ];
  const lines = entries.length > DIFF_LINE_LIMIT ? entries.slice(0, DIFF_LINE_LIMIT) : entries;
  if (entries.length > DIFF_LINE_LIMIT) truncated = true;
  const oldStart = removed.length ? prefix + 1 : prefix, newStart = added.length ? prefix + 1 : prefix;
  const header = '@@ -' + oldStart + ',' + removed.length + ' +' + newStart + ',' + added.length + ' @@';
  return { lines: [{ kind: '@', text: header }, ...lines], removed: removed.length, added: added.length, truncated };
}

// 同一画布在分类和页面之间切换；检查器独立读取固定版本。
export function createWorkbench({ React, h, request, formatSize, timeLabel }) {
  function ContextCanvas({ sessionId, live, directory, pages = [], initialMode = 'actual' }) {
    const [mode, setMode] = React.useState(initialMode), [category, setCategory] = React.useState(null);
    const [chosen, setChosen] = React.useState(null), [detailTab, setDetailTab] = React.useState('body');
    const [expanded, setExpanded] = React.useState(true), [showList, setShowList] = React.useState(false);
    const [manual, setManual] = React.useState(null), [filter, setFilter] = React.useState('all'), [offset, setOffset] = React.useState(0);
    const [readOffset, setReadOffset] = React.useState(0), [historyOffsets, setHistoryOffsets] = React.useState([]);
    const [readRef, setReadRef] = React.useState(null), [preview, setPreview] = React.useState(null), [versions, setVersions] = React.useState(null);
    const [diff, setDiff] = React.useState(null);
    const [drawer, setDrawer] = React.useState(false);
    const mapRef = React.useRef(null), inspectorRef = React.useRef(null);
    const [aspect, setAspect] = React.useState(1.8), [narrow, setNarrow] = React.useState(false);
    React.useEffect(() => {
      if (!mapRef.current || typeof ResizeObserver === 'undefined') return undefined;
      const observer = new ResizeObserver(([entry]) => {
        if (entry.contentRect.width > 0 && entry.contentRect.height > 0) setAspect(entry.contentRect.width / entry.contentRect.height);
        setNarrow(mapRef.current.closest('[data-vctx-dashboard]').clientWidth <= 760);
      });
      observer.observe(mapRef.current); return () => observer.disconnect();
    }, []);
    React.useEffect(() => {
      const dialog = inspectorRef.current;
      if (narrow && drawer && dialog && !dialog.open) dialog.showModal();
      else if (dialog?.open) dialog.close();
    }, [narrow, drawer]);
    const sent = live?.last_request, window = sent?.window, meter = windowMeter(sent?.meter);
    const actualPages = Array.isArray(window?.pages) ? window.pages : [];
    const toolPage = window?.tool_page && typeof window.tool_page === 'object' && !Array.isArray(window.tool_page) && Object.keys(window.tool_page).length > 0 ? window.tool_page : null;
    const actualRequestPages = toolPage ? [...actualPages, toolPage] : actualPages;
    const actualCategoryPages = id => id === 'tools' && toolPage ? [toolPage] : actualPages.filter(p => p.kind === id);
    const all = directory?.pages ?? pages;
    const virtualRows = all.filter(p => filter === 'all' || filter === 'resource' && p.kind === 'resource'
      || filter === 'plugin' && (!p.source_type || p.source_type === 'plugin')
      || filter === 'history' && p.kind !== 'resource' && p.source_type && p.source_type !== 'plugin');
    const start = Math.min(offset, Math.max(0, Math.ceil(virtualRows.length / 20) * 20 - 20));
    const fallbackCategories = [
      ['contract', '宿主指令', 'var(--cv-reference)'], ['history', '历史与工具结果', 'var(--cv-raw)'],
      ['tools', '工具定义', 'var(--cv-resource)'], ['other', '结构与未展开部分', 'var(--cv-soft)'],
    ].map(([id, title, color]) => ({ id, title, color, category: id, bytes: id === 'tools' ? toolPage?.bytes ?? window?.tools_bytes ?? 0 : id === 'other' ? window?.other_bytes ?? 0 : actualPages.filter(p => p.kind === id).reduce((sum, p) => sum + p.bytes, 0), type: 'category' })).filter(p => p.bytes > 0);
    const root = mode === 'actual' && category === null;
    const meterItems = meter ? meter.items.map(p => ({ ...p, type: 'category' })) : null;
    const rootItems = meterItems ? (toolPage && !meterItems.some(p => p.category === 'tools') ? [...meterItems, { id: 'tools', title: '工具定义', category: 'tools', color: 'var(--cv-resource)', bytes: toolPage.bytes ?? 0, type: 'category' }] : meterItems) : fallbackCategories;
    const items = root ? rootItems : mode === 'actual' ? actualCategoryPages(category).map(p => ({ ...p, type: 'request', injection: 'raw' })) : virtualRows.slice(start, start + 20).map(p => ({ ...p, type: 'source', display_title: pageTitle(p) }));
    const selectedBase = mode === 'actual' ? actualRequestPages : all;
    const selectedPage = chosen?.mode === mode && chosen.type !== 'category' ? selectedBase.find(p => p.id === chosen.id) : null;
    const selected = chosen?.mode === mode ? chosen.type === 'category' ? chosen
      : selectedPage ? { ...selectedPage, type: chosen.type, injection: mode === 'actual' ? 'raw' : selectedPage.injection } : null : null;
    const baselineRequest = live?.last_successful_request?.fingerprint === sent?.fingerprint ? live?.previous_successful_request : live?.last_successful_request;
    const requestBase = new Map(requestPages(baselineRequest).map(p => [p.id, p.content_hash]));
    const delivery = directory?.delivery;
    const sourceBase = manual?.sources ?? delivery?.sources;
    const normalizeHash = value => value?.replace(/^sha256:/u, '');
    function change(page) {
      if (!page || page.type === 'category') return '';
      const before = mode === 'actual' ? requestBase.get(page.id) : sourceBase?.[page.id];
      const known = mode === 'actual' ? Boolean(baselineRequest) : Boolean(sourceBase);
      if (!known || !page.content_hash) return '变化未知';
      if (before === undefined) return mode === 'actual' || manual || delivery?.coverage?.complete && page.source_type !== 'plugin' ? '新收入' : '变化未知';
      return !before ? '变化未知' : normalizeHash(before) === normalizeHash(page.content_hash) ? '内容未变' : '内容变更';
    }
    const resetRead = () => { setReadOffset(0); setHistoryOffsets([]); setReadRef(null); setPreview(null); setVersions(null); setDiff(null); };
    function select(page) {
      resetRead(); setDetailTab('body');
      if (page.type === 'category') {
        if (actualCategoryPages(page.category).length) { setCategory(page.category); setChosen(null); return; }
      }
      setChosen({ ...page, mode, unit: root && meter ? 'tokens' : 'bytes' }); setDrawer(true);
    }
    const isRequestPage = selected?.type === 'request';
    const readKey = selected?.type === 'source' ? JSON.stringify([sessionId, selected.id, selected.source_ref, selected.version, readRef, readOffset])
      : isRequestPage ? JSON.stringify(['request', sessionId, sent?.capture_id, selected.id, selected.content_hash, sent?.originals_available, readOffset]) : null;
    React.useEffect(() => {
      if (!readKey) return undefined;
      let alive = true;
      if (selected.type === 'request') {
        const fallback = boundedPreview(selected);
        const fail = reason => { if (alive) setPreview({ key: readKey, fallback: true, reason, result: { content: fallback, has_more: false } }); };
        const capture = sent?.capture_id;
        if (sent?.originals_available === false) { fail('捕获时未保留完整原文快照。'); return undefined; }
        if (!capture) { fail(sent?.originals_available === true ? '当前捕获缺少捕获标识，无法读取完整原文。' : '当前捕获未提供完整原文快照。'); return undefined; }
        if (!sessionId) { fail('缺少会话标识，无法读取完整原文。'); return undefined; }
        setPreview({ key: readKey, loading: true });
        const query = new URLSearchParams(Object.entries({ session: sessionId, capture, page: selected.id, offset: String(readOffset) }).filter(([, value]) => value !== undefined && value !== null && value !== ''));
        request('/vctx/request-page?' + query).then(result => {
          if (!alive) return;
          const part = result?.result;
          if (!part || typeof part.content !== 'string') { fail('返回的原文快照不可用'); return; }
          setPreview({ key: readKey, result: part });
        }, error => fail('读取完整原文失败：' + (error?.message ? String(error.message) : '请求未确认')));
        return () => { alive = false; };
      }
      setPreview({ key: readKey, loading: true });
      const query = new URLSearchParams({ session: sessionId, offset: String(readOffset),
        ...(readRef ? { ref: readRef } : Number.isSafeInteger(selected.version) ? { page_id: selected.id, version: String(selected.version) } : { ref: selected.source_ref }) });
      request('/vctx/page-preview?' + query).then(result => { if (alive) setPreview({ key: readKey, result: result.result }); },
        error => { if (alive) setPreview({ key: readKey, error: error.message }); });
      return () => { alive = false; };
    }, [readKey]);
    const baselinePage = baselineRequest && selected?.type === 'request' ? requestPages(baselineRequest).find(p => p.id === selected.id) ?? null : null;
    const diffActive = mode === 'actual' && selected?.type === 'request' && detailTab === 'diff';
    const diffKey = diffActive ? JSON.stringify([sessionId, selected.id, selected.content_hash ?? null, sent?.capture_id ?? null, sent?.originals_available ?? null,
      baselineRequest ? baselineRequest.capture_id ?? null : 'no-base', baselineRequest ? baselineRequest.originals_available ?? null : null,
      baselineRequest ? baselinePage ? baselinePage.content_hash ?? null : 'missing' : null]) : null;
    React.useEffect(() => {
      if (!diffKey) return undefined;
      let alive = true;
      const put = value => { if (alive) setDiff({ key: diffKey, ...value }); };
      if (!baselineRequest) { put({ status: 'unavailable', reason: '无基准：暂无成功交付的请求可用于对比。' }); return undefined; }
      if (!baselinePage) { put({ status: 'new', message: '新收入：基准请求窗口中没有此页。' }); return undefined; }
      const beforeHash = baselinePage.content_hash?.replace(/^sha256:/u, ''), afterHash = selected.content_hash?.replace(/^sha256:/u, '');
      if (beforeHash && afterHash && beforeHash === afterHash) { put({ status: 'same', message: '内容一致：当前页与基准页内容哈希相同。', hash: selected.content_hash }); return undefined; }
      if (!sessionId) { put({ status: 'unavailable', reason: '原文不可用：缺少会话标识，无法读取完整原文。' }); return undefined; }
      if (sent?.originals_available === false) { put({ status: 'unavailable', reason: '原文不可用：当前捕获的' + ORIGINAL_UNAVAILABLE + '，无法生成对比。' }); return undefined; }
      if (baselineRequest.originals_available === false) { put({ status: 'unavailable', reason: '原文不可用：基准捕获的' + ORIGINAL_UNAVAILABLE + '，无法生成对比。' }); return undefined; }
      if (!sent?.capture_id) { put({ status: 'unavailable', reason: '原文不可用：当前捕获缺少 capture_id，无法读取完整原文。' }); return undefined; }
      if (!baselineRequest.capture_id) { put({ status: 'unavailable', reason: '原文不可用：基准请求缺少 capture_id，无法读取完整原文。' }); return undefined; }
      put({ status: 'loading' });
      const readAll = async (capture, pageId) => {
        let offset = 0, text = '', length = 0, truncated = false;
        for (let count = 0; count < 256; count++) {
          if (!alive) return null;
          const query = new URLSearchParams({ session: sessionId, capture, page: pageId, offset: String(offset) });
          const response = await request('/vctx/request-page?' + query);
          const part = response?.result;
          if (!part || typeof part.content !== 'string') throw new Error('返回的原文快照不可用');
          const points = Array.from(part.content);
          if (length + points.length > DIFF_CHAR_LIMIT) { text += points.slice(0, DIFF_CHAR_LIMIT - length).join(''); truncated = true; break; }
          text += part.content; length += points.length;
          if (!part.has_more) return { text, truncated };
          const next = Number(part.next_offset);
          if (!Number.isFinite(next) || next <= offset) throw new Error('原文分页未推进');
          offset = next;
          if (count === 255) truncated = true;
        }
        return { text, truncated };
      };
      (async () => {
        try {
          const [after, before] = await Promise.all([readAll(sent.capture_id, selected.id), readAll(baselineRequest.capture_id, selected.id)]);
          if (!alive || !after || !before) return;
          const result = unifiedLineDiff(before.text, after.text);
          if (!result.lines.length) { put({ status: 'same', message: '内容一致：两侧完整原文的规范化文本相同。', hash: selected.content_hash }); return; }
          put({ status: 'changed', lines: result.lines, removed: result.removed, added: result.added, truncated: result.truncated || before.truncated || after.truncated, originalsTruncated: before.truncated || after.truncated, summary: '按行对比：旧 ' + result.removed + ' 行 → 新 ' + result.added + ' 行。' });
        } catch (error) {
          put({ status: 'unavailable', reason: '原文不可用：' + ORIGINAL_UNAVAILABLE + '，无法生成对比（' + (error?.message ? String(error.message) : '读取失败') + '）。' });
        }
      })();
      return () => { alive = false; };
    }, [diffKey]);
    const shown = preview?.key === readKey ? preview : null;
    const requestDiff = diff?.key === diffKey ? diff : diffKey ? { status: 'loading' } : null;
    const loadVersions = async () => {
      const id = selected.id;
      try {
        const query = new URLSearchParams({ session: sessionId, ...(selected.path ? { path: selected.path } : { page_id: selected.id }) });
        const result = await request('/vctx/page-versions?' + query); setVersions({ id, items: result.items });
      } catch (error) { setVersions({ id, error: error.message }); }
    };
    const measure = value => root && meter ? Number(value).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' tokens' : formatSize(value);
    const totalVirtual = all.reduce((sum, page) => sum + (Number.isFinite(page.bytes) ? page.bytes : 0), 0);
    const button = (title, click, props = {}) => h('button', { type: 'button', className: 'cv-btn', onClick: click, ...props }, title);
    const tileLabel = page => page.type === 'category' ? '分类 · 点击展开' : forms[page.injection] ?? forms.unknown;
    const title = root ? meter ? '窗口占用' : '捕获请求字节' : mode === 'actual' ? '请求页 · JSON 字节' : '已登记的虚拟上下文';
    const summary = root ? meter ? Number(meter.total).toLocaleString() + ' / ' + Number(meter.capacity).toLocaleString() : formatSize(sent?.bytes) : mode === 'actual' ? formatSize(items.reduce((n, p) => n + p.bytes, 0)) : formatSize(totalVirtual);
    const requestPreview = isRequestPage ? boundedPreview(selected) : undefined;
    const content = isRequestPage ? (typeof shown?.result?.content === 'string' ? shown.result.content : requestPreview) : shown?.result?.content;
    return renderCanvas({ h, button, layoutTiles: rows => layoutTiles(rows, aspect * (root && meter && !expanded ? meter.ratio : 1)), mapRef, inspectorRef, narrow, pageTitle, sourceName, forms, colors, mode, setMode, category, setCategory, selected, chosen, setChosen, detailTab, setDetailTab, drawer, setDrawer, root, meter, expanded, setExpanded, title, summary, items, all, virtualRows, start, showList, setShowList, filter, setFilter, setOffset, directory, sent, window, manual, setManual, select, resetRead, measure, tileLabel, change, fallbackCategories, loadVersions, versions, shown, content, readRef, setReadRef, readOffset, setReadOffset, historyOffsets, setHistoryOffsets, formatSize, timeLabel, requestDiff });
  }

  return { ContextCanvas };
}
