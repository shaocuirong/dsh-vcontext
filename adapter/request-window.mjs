import { createHash } from 'node:crypto';

const PREVIEW_BUDGET = 32768;
const PREVIEW_PER_ITEM = 2048;
const EXCERPT_CHARS = 120;
const EXCLUDED_KEYS = new Set(['replayState', 'replay', 'apiKey', 'authorization', 'headers']);

function sha256(text) {
  return createHash('sha256').update(text).digest('hex');
}

// 请求捕获与原文读取共用同一脱敏规则，避免原文旁路重新带回连接配置。
function sanitize(value) {
  return JSON.parse(JSON.stringify(value, (key, item) => EXCLUDED_KEYS.has(key) ? undefined : item));
}

function analyze(serialized) {
  const payload = JSON.parse(serialized);
  const messages = sanitize(payload.messages ?? []);
  const tools = sanitize(payload.tools ?? []);
  const groups = [];
  let current = null;
  for (const message of messages) {
    const contract = ['system', 'developer'].includes(message.role);
    if (!current || contract !== current.contract || (!contract && message.role === 'user')) {
      current = { contract, messages: [] }; groups.push(current);
    }
    current.messages.push(message);
  }
  const toolsJson = JSON.stringify(tools);
  const toolsPresent = payload.tools != null
    && !(Array.isArray(payload.tools) && payload.tools.length === 0);
  return { groups, tools, toolsJson, toolsPresent };
}

function previewOf(body, count) {
  if (count <= 0) return '';
  const characters = Array.from(body.slice(0, Math.max(4096, count * 2)));
  return characters.slice(0, count).join('');
}

function clip(text, maximum = EXCERPT_CHARS) {
  const characters = Array.from(String(text ?? '').replace(/\s+/gu, ' ').trim());
  if (characters.length <= maximum) return characters.join('');
  return characters.slice(0, maximum - 1).join('') + '…';
}

function readable(value, depth = 0) {
  if (value == null || depth > 8) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return value.map(item => readable(item, depth + 1)).filter(Boolean).join(' ');
  if (typeof value !== 'object') return '';
  if (typeof value.text === 'string') return value.text;
  if (typeof value.content === 'string') return value.content;
  if (Array.isArray(value.content)) return readable(value.content, depth + 1);
  if (value.type === 'tool-call' || value.type === 'tool_call') {
    const name = value.name ?? value.toolName ?? value.function?.name ?? '';
    return name ? `[工具调用 ${name}]` : '[工具调用]';
  }
  if (typeof value.function === 'object' && value.function) return readable(value.function, depth + 1);
  if (typeof value.name === 'string' && typeof value.description === 'string') {
    return `${value.name}: ${value.description}`;
  }
  if (typeof value.name === 'string') return value.name;
  if (typeof value.description === 'string') return value.description;
  return '';
}

function messageExcerpt(messages, fallback) {
  const parts = [];
  let total = 0;
  for (const message of messages) {
    const content = message?.content;
    let text = '';
    if (typeof content === 'string') text = content;
    else if (Array.isArray(content)) {
      const pieces = [];
      for (const part of content) {
        if (typeof part?.text === 'string') pieces.push(part.text);
        else if (part?.type === 'tool-call' || part?.type === 'tool_call') pieces.push(readable(part));
        else if (part?.type === 'tool-result') pieces.push(readable(part.content ?? part.result ?? ''));
        if (pieces.length >= 8) break;
      }
      text = pieces.join(' ');
    } else if (content != null) text = readable(content);
    if (!text) continue;
    parts.push(text);
    total += Array.from(text).length;
    if (total > EXCERPT_CHARS * 4) break;
  }
  const excerpt = clip(parts.join(' '));
  return excerpt || clip(fallback);
}

// 请求页只描述捕获时的表示，不推断历史目录身份或发送成功状态。
export function describeRequestWindow(serialized) {
  const { groups, tools, toolsJson, toolsPresent } = analyze(serialized);
  const pageGroups = groups.slice(0, 128);
  const bodies = pageGroups.map(group => JSON.stringify(group.messages));
  // 预览预算在请求页与工具定义之间公平分配，保证每一页都有非空节选。
  const itemCount = bodies.length + (toolsPresent ? 1 : 0);
  const perItem = itemCount > 0 ? Math.max(1, Math.min(PREVIEW_PER_ITEM, Math.floor(PREVIEW_BUDGET / itemCount))) : 0;
  const pages = pageGroups.map((group, index) => {
    const body = bodies[index];
    const bytes = Buffer.byteLength(body, 'utf8') - 2;
    const preview = previewOf(body, perItem);
    return { id: `request-page-${index}`, kind: group.contract ? 'contract' : 'history',
      title: group.contract ? '宿主指令' : `请求页 ${index + 1}`, bytes,
      content_hash: sha256(body),
      message_count: group.messages.length, preview, excerpt: messageExcerpt(group.messages, body),
      truncated: body.length > preview.length };
  });
  const total = Buffer.byteLength(serialized, 'utf8');
  const toolBytes = Buffer.byteLength(toolsJson, 'utf8');
  const toolPage = toolsPresent ? (() => {
    const preview = previewOf(toolsJson, perItem);
    return { id: 'request-tools', kind: 'tools', title: '工具定义', bytes: toolBytes,
      content_hash: sha256(toolsJson), preview, excerpt: clip(readable(tools)) || clip(toolsJson),
      truncated: toolsJson.length > preview.length };
  })() : null;
  const represented = pages.reduce((sum, page) => sum + page.bytes, 0) + toolBytes;
  return { unit: 'json_bytes', total, pages, ...(toolPage ? { tool_page: toolPage } : {}), tools_bytes: toolBytes,
    other_bytes: total - represented, truncated: groups.length > pages.length,
    scope: 'captured_request', delivery: 'unknown' };
}

// 完整脱敏原文只供闭包内按需分页读取，绝不并入公开的预览描述。
export function describeRequestOriginals(serialized) {
  const { groups, toolsJson, toolsPresent } = analyze(serialized);
  const originals = groups.slice(0, 128).map((group, index) => {
    const content = JSON.stringify(group.messages);
    return { id: `request-page-${index}`, kind: group.contract ? 'contract' : 'history',
      title: group.contract ? '宿主指令' : `请求页 ${index + 1}`,
      bytes: Buffer.byteLength(content, 'utf8') - 2, content, content_hash: sha256(content) };
  });
  if (toolsPresent) {
    originals.push({ id: 'request-tools', kind: 'tools', title: '工具定义',
      bytes: Buffer.byteLength(toolsJson, 'utf8'), content: toolsJson, content_hash: sha256(toolsJson) });
  }
  return originals;
}
