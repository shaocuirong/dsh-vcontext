import test from 'node:test';
import assert from 'node:assert/strict';
import { Context } from '@deepseek-ai/cordis';
import { SessionStore } from './session-fixture.mjs';
import { markAgentLoopRequest } from '@deepseek-ai/dsh-llm';
import { createLiveContext, describeContext } from '../adapter/live-context.mjs';

test('只有正常结束的主请求推进比较基准，失败与辅助调用不推进', async () => {
  const root = new Context(), live = createLiveContext(root);
  async function send(text, main, finish) {
    const options = { sessionId: 's', messages: [{ role: 'user', content: text }] };
    const stream = root.waterfall('llm/stream', main ? markAgentLoopRequest(options) : options,
      () => (async function* () { if (finish) yield { type: 'finish', reason: { kind: finish } }; })());
    for await (const _chunk of stream) { /* 消费回执。 */ }
  }
  try {
    await send('first', true, 'stop');
    const first = (await live.read('s')).last_successful_request;
    assert.equal(first.window.delivery, 'confirmed');
    await send('failed', true, 'error');
    await send('auxiliary', false, 'stop');
    assert.equal((await live.read('s')).last_successful_request.fingerprint, first.fingerprint);
    await send('second', true, 'tool-calls');
    const after = await live.read('s');
    assert.equal(after.previous_successful_request.fingerprint, first.fingerprint);
    assert.notEqual(after.last_successful_request.fingerprint, first.fingerprint);
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('observed trends are bounded, metadata-only and do not invent repeated refresh points', async () => {
  const root = new Context(); root.provide('sessions');
  let size = 1;
  const session = { deriveMessages: () => [{ role: 'user', content: 'SECRET_BODY'.repeat(size) }] };
  root.set('sessions', { get: id => id === 'a' ? session : null });
  const live = createLiveContext(root);
  try {
    await live.read('a'); await live.read('a');
    assert.equal((await live.read('a')).observations.length, 1);
    for (size = 2; size < 80; size++) await live.read('a');
    const result = await live.read('a');
    assert.equal(result.observations.length, 60);
    assert.doesNotMatch(JSON.stringify(result.observations), /SECRET_BODY|preview/);
    assert.equal((await live.read('other')).observations.length, 0);
    root.waterfall('llm/stream', markAgentLoopRequest({ sessionId: 'a', messages: session.deriveMessages() }), () => null);
    assert.equal((await live.read('a')).observations.at(-1).kind, 'request');
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('reads current derived history each time and captures each request separately', async () => {
  const root = new Context();
  root.provide('sessions');
  let messages = [{ role: 'system', content: 'instructions' }, { role: 'user', content: 'first' }];
  root.set('sessions', { get: id => id === 'alice' ? {
    deriveMessages: () => messages, requestHeader: () => ({ config: { model: 'deepseek' }, tools: [] }),
  } : undefined });
  const live = createLiveContext(root);
  try {
    assert.equal((await live.read('alice')).current.message_count, 2);
    const send = () => root.waterfall('llm/stream', markAgentLoopRequest({ sessionId: 'alice', messages, apiKey: 'DO_NOT_EXPOSE' }), () => 'stream');
    assert.equal(send(), 'stream');
    const first = (await live.read('alice')).last_request;
    messages = [...messages, { role: 'assistant', content: 'new reply' }];
    assert.equal((await live.read('alice')).current.message_count, 3);
    assert.equal((await live.read('alice')).last_request.message_count, 2);
    send();
    assert.equal((await live.read('alice')).last_request.message_count, 3);
    assert.notEqual((await live.read('alice')).last_request.fingerprint, first.fingerprint);
    // A surface replacement must discard the previous history, not append it.
    messages = [{ role: 'user', content: 'compacted summary' }];
    assert.doesNotMatch((await live.read('alice')).current.preview, /first|new reply/);
    assert.equal((await live.read('bob')).current, null);
    assert.equal((await live.read('bob')).last_request, null);
    assert.doesNotMatch(JSON.stringify((await live.read('alice'))), /DO_NOT_EXPOSE/);
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('auxiliary LLM calls never overwrite the last main AgentLoop request or its trend', async () => {
  const root = new Context(), live = createLiveContext(root);
  try {
    root.waterfall('llm/stream', { sessionId: 's', messages: [{ role: 'user', content: 'AUXILIARY_SECRET' }] }, () => null);
    assert.equal((await live.read('s')).last_request, null);
    root.waterfall('llm/stream', markAgentLoopRequest({ sessionId: 's', messages: [{ role: 'user', content: 'real conversation' }] }), () => null);
    const before = await live.read('s');
    root.waterfall('llm/stream', { sessionId: 's', messages: [{ role: 'user', content: 'AUXILIARY_SECRET' }] }, () => null);
    const after = await live.read('s');
    assert.equal(after.last_request.fingerprint, before.last_request.fingerprint);
    assert.equal(after.observations.filter(p => p.kind === 'request').length, 1);
    assert.equal(after.auxiliary_calls.count, 2);
    assert.doesNotMatch(JSON.stringify(after.auxiliary_calls), /SECRET|preview/);
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('native SessionStore append and surface compaction are reflected without restarting', async () => {
  const root = new Context();
  const sessions = new SessionStore(root);
  const session = sessions.create('native-live');
  const live = createLiveContext(root);
  const user = (id, text) => ({ id, role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text }] });
  try {
    const first = session.append('user/message', user('one', 'original'), { surfaceOp: 'append' });
    assert.equal((await live.read('native-live')).current.message_count, 1);
    const second = session.append('user/message', user('two', 'new message'), { surfaceOp: 'append' });
    assert.equal((await live.read('native-live')).current.message_count, 2);
    session.append('user/message', user('summary', 'compacted summary'), {
      surfaceOp: { op: 'replace', startSeq: first.seq, endSeq: second.seq }, sourceEventSeqs: [first.seq, second.seq],
    });
    const current = (await live.read('native-live')).current;
    assert.equal(current.message_count, 1);
    assert.match(current.preview, /compacted summary/);
    assert.doesNotMatch(current.preview, /original|new message/);
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('previews are bounded and adapter replay data is excluded', () => {
  const result = describeContext([{ role: 'user', content: '中文'.repeat(50000), source: { replayState: 'SECRET_REPLAY' } },
    { role: 'assistant', content: 'LATEST_REPLY' }]);
  assert.equal(result.truncated, true);
  assert.ok(result.preview.length < 66000);
  assert.ok(result.bytes > result.preview.length);
  assert.doesNotMatch(result.preview, /SECRET_REPLAY/);
  assert.match(result.preview, /LATEST_REPLY/);
});

test('主请求捕获 UUID，完整脱敏原文留在闭包且 read 结果不泄露正文', async () => {
  const root = new Context(), live = createLiveContext(root);
  const marker = 'MIDDLE_ORIGINAL_ONLY';
  const messages = [
    { role: 'system', content: '约束', apiKey: 'SECRET_PROMPT_KEY' },
    { role: 'user', content: '开头'.repeat(20000) + marker + '结尾'.repeat(20000) },
  ];
  const tools = [{ name: 'read', description: '读取文件', apiKey: 'SECRET_TOOL_KEY' }];
  try {
    const options = { sessionId: 's', messages, tools, apiKey: 'DO_NOT_EXPOSE',
      headers: { authorization: 'SECRET_HEADER' }, replayState: 'SECRET_REPLAY' };
    const stream = root.waterfall('llm/stream', markAgentLoopRequest(options),
      () => (async function* () { yield { type: 'finish', reason: { kind: 'stop' } }; })());
    for await (const _chunk of stream) { /* 消费回执。 */ }
    const read = await live.read('s');
    const capture = read.last_request.capture_id;
    assert.match(capture, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/u);
    assert.equal(read.originals_available, true);
    assert.equal(read.last_successful_request.capture_id, capture);
    const serializedRead = JSON.stringify(read);
    assert.doesNotMatch(serializedRead, new RegExp(marker));
    assert.doesNotMatch(serializedRead, /DO_NOT_EXPOSE|SECRET_PROMPT_KEY|SECRET_TOOL_KEY|SECRET_HEADER|SECRET_REPLAY/);
    const toolOriginal = live.readOriginal('s', { capture_id: capture, page_id: 'request-tools' });
    assert.ok(toolOriginal);
    assert.match(toolOriginal.content, /读取文件/);
    assert.doesNotMatch(toolOriginal.content, /SECRET_TOOL_KEY/);
    assert.equal(toolOriginal.page_id, 'request-tools');
    assert.equal(toolOriginal.capture_id, capture);
    assert.equal(toolOriginal.offset, 0);
    assert.equal(toolOriginal.has_more, false);
    let found = false;
    for (const page of read.last_request.window.pages) {
      let offset = 0;
      while (true) {
        const chunk = live.readOriginal('s', { capture_id: capture, page_id: page.id, offset, limit: 32768 });
        assert.ok(chunk);
        assert.equal(chunk.bytes, page.bytes);
        assert.equal(chunk.content_hash, page.content_hash);
        assert.equal(chunk.page_id, page.id);
        assert.equal(chunk.capture_id, capture);
        assert.equal(chunk.offset, offset);
        assert.ok(Array.from(chunk.content).length <= 32768);
        if (chunk.content.includes(marker)) found = true;
        if (!chunk.has_more) { assert.equal(chunk.next_offset, chunk.total_chars); break; }
        assert.ok(chunk.next_offset > offset);
        offset = chunk.next_offset;
      }
    }
    assert.equal(found, true);
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('原文按 Unicode 码点分页且 emoji 不拆分，尾部完整并处理越界与非法段', async () => {
  const root = new Context(), live = createLiveContext(root);
  const tail = '尾部全文🙂TAIL_END';
  const messages = [{ role: 'user', content: '🙂a'.repeat(18000) + tail }];
  try {
    root.waterfall('llm/stream', markAgentLoopRequest({ sessionId: 'e', messages }), () => null);
    const read = await live.read('e');
    const capture = read.last_request.capture_id, page_id = 'request-page-0';
    const full = live.readOriginal('e', { capture_id: capture, page_id, offset: 0, limit: 1000000 });
    assert.ok(full);
    assert.equal(Array.from(full.content).length, 32768);
    assert.ok(full.total_chars > 32768);
    assert.equal(full.next_offset, 32768);
    assert.equal(full.has_more, true);
    const dflt = live.readOriginal('e', { capture_id: capture, page_id });
    assert.equal(dflt.content, full.content);
    assert.equal(dflt.limit, undefined);
    let joined = '', offset = 0, guard = 0;
    while (true) {
      const chunk = live.readOriginal('e', { capture_id: capture, page_id, offset, limit: 257 });
      assert.ok(chunk);
      assert.equal(chunk.offset, offset);
      assert.equal(chunk.next_offset, offset + Array.from(chunk.content).length);
      assert.equal(chunk.total_chars, dflt.total_chars);
      assert.ok(Array.from(chunk.content).length <= 257);
      assert.doesNotMatch(chunk.content, /[\uD800-\uDFFF]/u);
      joined += chunk.content;
      if (!chunk.has_more) break;
      offset = chunk.next_offset;
      if (++guard > 1000) throw new Error('pagination did not terminate');
    }
    assert.equal(joined, JSON.stringify(messages));
    assert.ok(joined.includes(tail));
    assert.equal(Array.from(joined).length, dflt.total_chars);
    const beyondOffset = dflt.total_chars + 50;
    const beyond = live.readOriginal('e', { capture_id: capture, page_id, offset: beyondOffset, limit: 10 });
    assert.equal(beyond.content, '');
    assert.equal(beyond.has_more, false);
    assert.equal(beyond.offset, beyondOffset);
    assert.equal(beyond.next_offset, beyondOffset);
    assert.equal(beyond.total_chars, dflt.total_chars);
    assert.equal(beyond.bytes, read.last_request.window.pages[0].bytes);
    assert.equal(live.readOriginal('e', { capture_id: capture, page_id, offset: -1 }), null);
    assert.equal(live.readOriginal('e', { capture_id: capture, page_id, limit: 0 }), null);
    assert.equal(live.readOriginal('e', { capture_id: capture, page_id: 'request-page-99' }), null);
    assert.equal(live.readOriginal('e', { capture_id: capture, page_id: 'request-tools' }), null);
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('原文只对所属会话可见，LRU 逐出最旧但保留刚存，dispose 清空', async () => {
  const root = new Context(), live = createLiveContext(root, { originalBytes: 250 });
  const send = (sessionId, text) => root.waterfall('llm/stream', markAgentLoopRequest({
    sessionId, messages: [{ role: 'user', content: text }] }), () => null);
  try {
    send('alice', 'A'.repeat(80));
    const first = (await live.read('alice')).last_request.capture_id;
    assert.ok(live.readOriginal('alice', { capture_id: first, page_id: 'request-page-0', offset: 0, limit: 8 }));
    assert.equal(live.readOriginal('bob', { capture_id: first, page_id: 'request-page-0' }), null);
    assert.equal((await live.read('bob')).originals_available, false);
    send('alice', 'B'.repeat(80));
    const second = (await live.read('alice')).last_request.capture_id;
    assert.notEqual(first, second);
    assert.ok(live.readOriginal('alice', { capture_id: first, page_id: 'request-page-0' }));
    assert.ok(live.readOriginal('alice', { capture_id: second, page_id: 'request-page-0' }));
    assert.equal((await live.read('alice')).originals_available, true);
    send('alice', 'C'.repeat(80));
    const third = (await live.read('alice')).last_request.capture_id;
    assert.notEqual(second, third);
    assert.equal(live.readOriginal('alice', { capture_id: first, page_id: 'request-page-0' }), null);
    assert.ok(live.readOriginal('alice', { capture_id: second, page_id: 'request-page-0' }));
    assert.ok(live.readOriginal('alice', { capture_id: third, page_id: 'request-page-0' }));
    send('alice', 'D'.repeat(2000));
    const big = (await live.read('alice')).last_request.capture_id;
    assert.ok(live.readOriginal('alice', { capture_id: big, page_id: 'request-page-0', offset: 0, limit: 16 }));
    assert.equal(live.readOriginal('alice', { capture_id: third, page_id: 'request-page-0' }), null);
    await live.dispose();
    assert.equal(live.readOriginal('alice', { capture_id: big, page_id: 'request-page-0' }), null);
    const after = await live.read('alice');
    assert.equal(after.originals_available, false);
    assert.equal(after.last_request, null);
  } finally { await live.dispose(); await root.fiber.dispose(); }
});

test('原文快照默认最多保留 32 份', async () => {
  const root = new Context(), live = createLiveContext(root);
  const captures = [];
  try {
    for (let index = 0; index < 33; index++) {
      root.waterfall('llm/stream', markAgentLoopRequest({ sessionId: 'many',
        messages: [{ role: 'user', content: `m${index}` }] }), () => null);
      captures.push((await live.read('many')).last_request.capture_id);
    }
    assert.equal(live.readOriginal('many', { capture_id: captures[0], page_id: 'request-page-0' }), null);
    assert.ok(live.readOriginal('many', { capture_id: captures[1], page_id: 'request-page-0' }));
    assert.ok(live.readOriginal('many', { capture_id: captures[32], page_id: 'request-page-0' }));
  } finally { await live.dispose(); await root.fiber.dispose(); }
});
