import { createHash, randomUUID } from 'node:crypto';
import { isAgentLoopRequest } from '@deepseek-ai/dsh-llm';
import { readContextIntegration } from './context-integration.mjs';
import { createSessionAccess } from './session/access.mjs';
import { describeRequestOriginals, describeRequestWindow } from './request-window.mjs';

const ORIGINAL_PAGE_LIMIT = 32768;
const DEFAULT_ORIGINAL_BYTES = 64 * 1024 * 1024;
const ORIGINAL_SNAPSHOT_LIMIT = 32;
const EXCLUDED_KEYS = ['replayState', 'replay', 'apiKey', 'authorization', 'headers'];

function buildContext(messages, tools = [], route = {}) {
  const roles = {};
  for (const message of messages) roles[message.role] = (roles[message.role] ?? 0) + 1;
  const serialized = JSON.stringify({ messages, tools }, (key, value) =>
    EXCLUDED_KEYS.includes(key) ? undefined : value);
  const view = {
    message_count: messages.length, tool_count: tools.length, roles,
    bytes: Buffer.byteLength(serialized, 'utf8'),
    fingerprint: createHash('sha256').update(serialized).digest('hex'),
    window: describeRequestWindow(serialized),
    provider: route.provider, model: route.model,
    preview: serialized.length <= 65536 ? serialized
      : serialized.slice(0, 32768) + '\n… 中间内容已省略 …\n' + serialized.slice(-32768),
    truncated: serialized.length > 65536,
  };
  return { view, serialized };
}

// 只保留可展示的请求数据，排除连接配置、重放封套、取消信号与凭据。
export function describeContext(messages, tools = [], route = {}) {
  return buildContext(messages, tools, route).view;
}

export function createLiveContext(ctx, { diagnostics, contextIntegration = true, access: suppliedAccess, admission,
  originalBytes = DEFAULT_ORIGINAL_BYTES, originalSnapshots = ORIGINAL_SNAPSHOT_LIMIT } = {}) {
  const access = suppliedAccess ?? createSessionAccess(ctx, { diagnostics });
  let disposed = false, disposal;
  const sent = new Map();
  const successful = new Map();
  const auxiliary = new Map();
  const observations = new Map();
  let observationId = 0;
  // 完整脱敏原文只驻留闭包 LRU，读结果与观测元数据永不携带正文。
  const originals = new Map();
  let originalStoredBytes = 0;
  const maxOriginalBytes = Number.isFinite(originalBytes) && originalBytes >= 0 ? originalBytes : DEFAULT_ORIGINAL_BYTES;
  const maxOriginalSnapshots = Number.isSafeInteger(originalSnapshots) && originalSnapshots > 0
    ? originalSnapshots : ORIGINAL_SNAPSHOT_LIMIT;
  function evictOldestOriginal() {
    const oldest = originals.entries().next().value;
    if (!oldest) return;
    originals.delete(oldest[0]);
    originalStoredBytes -= oldest[1].bytes;
  }
  function rememberOriginal(sessionId, captureId, items) {
    if (disposed || !captureId) return;
    const existing = originals.get(captureId);
    if (existing) { originalStoredBytes -= existing.bytes; originals.delete(captureId); }
    const pages = new Map(items.map(item => [item.id, item]));
    const bytes = items.reduce((sum, item) => sum + Buffer.byteLength(item.content, 'utf8'), 0);
    originals.set(captureId, { sessionId, bytes, pages });
    originalStoredBytes += bytes;
    // 单个快照超过预算时仍保留刚存入的这一份，只逐出更旧的快照。
    while (originals.size > 1 && (originals.size > maxOriginalSnapshots || originalStoredBytes > maxOriginalBytes)) {
      evictOldestOriginal();
    }
  }
  function originalsAvailable(sessionId, captureId) {
    if (!captureId) return false;
    const entry = originals.get(captureId);
    return Boolean(entry && entry.sessionId === sessionId);
  }
  function remember(id, view, kind) {
    if (disposed) return;
    let history = observations.get(id);
    if (!history) {
      if (observations.size >= 128) observations.delete(observations.keys().next().value);
      history = []; observations.set(id, history);
    }
    const last = history.findLast(item => item.kind === kind);
    if (kind === 'derived' && last?.fingerprint === view.fingerprint) return;
    history.push({ id: ++observationId, kind, at: Date.now(), bytes: view.bytes,
      message_count: view.message_count, tool_count: view.tool_count, fingerprint: view.fingerprint,
      roles: { ...view.roles } });
    if (history.length > 60) history.splice(0, history.length - 60);
  }
  const pending = new Map();
  const lifetime = new AbortController();
  const dispose = ctx.on('llm/stream', (options, next) => {
    if (disposed) return next();
    let captured;
    try {
      if (typeof options.sessionId === 'string' && Array.isArray(options.messages)) {
        const { view, serialized } = buildContext(options.messages, options.tools, options);
        const snapshot = { ...view, captured_at: Date.now() };
        try {
          const session = ctx.get('agents')?.get?.(options.sessionId)?.session ?? ctx.get('sessions')?.get?.(options.sessionId);
          if (session) snapshot.meter = readContextIntegration(ctx, session, { enabled: contextIntegration, diagnostics });
        } catch { /* 缺少同一时点的宿主计量时保留未知。 */ }
        if (isAgentLoopRequest(options)) {
          snapshot.capture_id = randomUUID();
          captured = snapshot;
          sent.delete(options.sessionId);
          sent.set(options.sessionId, snapshot);
          remember(options.sessionId, snapshot, 'request');
          if (sent.size > 128) sent.delete(sent.keys().next().value);
          try { rememberOriginal(options.sessionId, snapshot.capture_id, describeRequestOriginals(serialized)); }
          catch { diagnostics?.record('context.original.failed', 'warn', { error_type: 'Error' }); }
        } else {
          const count = (auxiliary.get(options.sessionId)?.count ?? 0) + 1;
          auxiliary.delete(options.sessionId);
          auxiliary.set(options.sessionId, { count, bytes: snapshot.bytes, message_count: snapshot.message_count,
            captured_at: snapshot.captured_at, provider: snapshot.provider, model: snapshot.model });
          if (auxiliary.size > 128) auxiliary.delete(auxiliary.keys().next().value);
        }
      }
    } catch {
      diagnostics?.record('context.capture.failed', 'warn', { error_type: 'Error' });
    }
    const stream = next();
    if (!captured || typeof stream?.[Symbol.asyncIterator] !== 'function') return stream;
    return (async function* () {
      let finished = false;
      for await (const chunk of stream) {
        if (!finished && !disposed && !options.signal?.aborted && chunk.type === 'finish'
          && ['stop', 'tool-calls', 'max-tokens'].includes(chunk.reason?.kind)) {
          finished = true;
          captured.window.delivery = 'confirmed';
          const previous = successful.get(options.sessionId)?.current ?? null;
          const toolPage = captured.window.tool_page;
          const confirmed = { delivery: 'confirmed', pages: captured.window.pages.map(({ id, content_hash }) => ({ id, content_hash })) };
          if (toolPage) confirmed.tool_page = { id: toolPage.id, kind: toolPage.kind, title: toolPage.title,
            bytes: toolPage.bytes, content_hash: toolPage.content_hash, truncated: toolPage.truncated };
          successful.delete(options.sessionId);
          successful.set(options.sessionId, { current: { fingerprint: captured.fingerprint, captured_at: captured.captured_at,
            capture_id: captured.capture_id, window: confirmed }, previous });
          if (successful.size > 128) successful.delete(successful.keys().next().value);
        }
        yield chunk;
      }
    })();
  });
  function describe(sessionId, session, source, readError) {
    let current = null;
    try {
      if (session?.deriveMessages) {
        const header = session.requestHeader?.();
        current = describeContext(session.deriveMessages(), header?.tools, header?.config);
        remember(sessionId, current, 'derived');
      }
    } catch {
      readError ??= 'HISTORY_READ_FAILED';
      diagnostics?.record('context.derive.failed', 'warn', { error_type: 'Error' });
    }
    const lastRequest = sent.get(sessionId) ?? null;
    const lastRequestView = lastRequest
      ? { ...lastRequest, originals_available: originalsAvailable(sessionId, lastRequest.capture_id) } : null;
    const completed = successful.get(sessionId);
    const withAvailability = entry => entry
      ? { ...entry, originals_available: originalsAvailable(sessionId, entry.capture_id) } : null;
    return { current, last_request: lastRequestView, checked_at: Date.now(),
      last_successful_request: withAvailability(completed?.current),
      previous_successful_request: withAvailability(completed?.previous),
      originals_available: Boolean(lastRequestView?.originals_available),
      ...(admission ? { admission: admission.status(sessionId) } : {}),
      auxiliary_calls: auxiliary.get(sessionId) ?? null,
      observations: structuredClone(observations.get(sessionId) ?? []),
      dsh_context: readContextIntegration(ctx, session, { enabled: contextIntegration, diagnostics }),
      source: current ? source : 'unavailable', ...(readError ? { read_error: readError } : {}) };
  }
  return {
    async read(sessionId) {
      if (disposed) return describe(sessionId, null, '', 'HISTORY_READ_FAILED');
      if (pending.has(sessionId)) return pending.get(sessionId);
      // 同会话共享派生结果；观察的串行准入、取消与释放统一由Access负责。
      const task = access.withRead(sessionId, { signal: lifetime.signal },
        view => describe(sessionId, view, view.source)).catch(error => {
        if (!disposed) diagnostics?.record('context.history.failed', 'warn', { error_type: 'Error' });
        const code = error?.code === 'NOT_FOUND' ? 'HISTORY_NOT_FOUND'
          : error?.code === 'BUSY' ? 'HISTORY_BUSY'
          : ['HISTORY_UNAVAILABLE', 'UNAVAILABLE'].includes(error?.code) ? 'HISTORY_UNAVAILABLE'
          : 'HISTORY_READ_FAILED';
        return describe(sessionId, null, '', code);
      });
      pending.set(sessionId, task);
      try { return await task; }
      finally { pending.delete(sessionId); }
    },
    readOriginal(sessionId, input = {}) {
      if (disposed) return null;
      const { capture_id, page_id, offset = 0, limit = ORIGINAL_PAGE_LIMIT } = input ?? {};
      if (typeof sessionId !== 'string' || !sessionId
        || typeof capture_id !== 'string' || !capture_id
        || typeof page_id !== 'string' || !page_id) return null;
      if (!Number.isSafeInteger(offset) || offset < 0
        || !Number.isSafeInteger(limit) || limit < 1) return null;
      const entry = originals.get(capture_id);
      if (!entry || entry.sessionId !== sessionId) return null;
      const original = entry.pages.get(page_id);
      if (!original) return null;
      // 成功命中刷新 LRU 次序；eviction 仍只发生在写入新快照时。
      originals.delete(capture_id); originals.set(capture_id, entry);
      const step = Math.min(limit, ORIGINAL_PAGE_LIMIT);
      const characters = Array.from(original.content);
      const totalChars = characters.length;
      const part = offset < totalChars ? characters.slice(offset, offset + step) : [];
      const content = part.join('');
      const nextOffset = offset + part.length;
      return { content, offset, next_offset: nextOffset, total_chars: totalChars,
        has_more: nextOffset < totalChars, bytes: original.bytes, content_hash: original.content_hash,
        page_id, capture_id };
    },
    dispose() {
      if (disposal) return disposal;
      disposed = true;
      lifetime.abort();
      dispose();
      sent.clear(); successful.clear(); auxiliary.clear(); observations.clear();
      originals.clear(); originalStoredBytes = 0;
      disposal = (async () => {
        await Promise.allSettled([...pending.values()]);
        pending.clear();
        if (!suppliedAccess) await access.dispose();
      })();
      return disposal;
    },
  };
}
