import test from 'node:test';
import assert from 'node:assert/strict';
import { tmpdir } from 'node:os';
import { Context } from '@deepseek-ai/cordis';
import { SessionStore, useNativeTools } from './session-fixture.mjs';
import { createHistoryArchive } from '../adapter/history-archive.mjs';
import { segmentHistoryPages } from '../adapter/history-segmenter.mjs';
import { createHandler } from '../adapter/routes.mjs';
import { join } from 'node:path';
import { createVolatile } from '@deepseek-ai/cosmokit';
import { AgentRegistry } from '@deepseek-ai/dsh-agent';
import { AgentLoop } from '@deepseek-ai/dsh-agent-loop';
import { LlmAdapter, LlmRuntime } from '@deepseek-ai/dsh-llm';
import { SystemPrompt } from '@deepseek-ai/dsh-system-prompt';
import { ToolRuntime } from '@deepseek-ai/dsh-tools';
import { SessionProjectionRegistry } from '@deepseek-ai/dsh-session-projection';
import { planHistoryPageOut } from '../adapter/history-planner.mjs';

const text = (id, role, value, source) => ({ id, role, source,
  content: [{ type: 'text', text: value }] });

const resultMessage = (id, callId, value) => ({ id, role: 'tool', toolCallId: callId,
  source: { kind: 'tool', callId }, content: [{ type: 'text', text: value }] });

const toolAssistant = (id, callIds) => ({ id, role: 'assistant',
  source: { kind: 'model', provider: 'offline', model: 'fixture' },
  content: callIds.map(callId => ({ type: 'tool-call', id: callId, name: 'read', arguments: '{}' })) });

function createFixture() {
  const root = new Context();
  const sessions = new SessionStore(root);
  const session = sessions.create('paging-fixture', { meta: { cwd: tmpdir(), delegationDepth: 0 } });
  root.on('session/flush', () => {});
  const agent = { id: session.id, session, async runMaintenance(work) {
    return work(new AbortController().signal);
  } };
  root.provide('agents');
  root.set('agents', new Map([[agent.id, agent]]));
  const archive = createHistoryArchive(root);
  return { root, session, agent, archive,
    async dispose() { await archive.dispose(); await root.fiber.dispose(); } };
}

function buildSession(session) {
  session.append('turn/start', { turn: 1 });
  const userSeq = session.append('user/message',
    text('u1', 'user', 'page request', { kind: 'user' }), { surfaceOp: 'append' }).seq;
  let bigCallSeq = null;
  let bigResultSeq = null;
  let parallelSeq = null;
  const parallelResults = [];
  for (let step = 1; step <= 6; step++) {
    session.append('step/start', { turn: 1, step });
    if (step === 2) {
      bigCallSeq = session.append('assistant/message', { turn: 1, step, stream: [],
        message: toolAssistant('big-call', ['big-call']) }, { surfaceOp: 'append' }).seq;
      bigResultSeq = session.append('tool/result', { turn: 1, step,
        message: resultMessage('big-result', 'big-call', 'X'.repeat(100000)) }, { surfaceOp: 'append' }).seq;
    } else if (step === 3) {
      parallelSeq = session.append('assistant/message', { turn: 1, step, stream: [],
        message: toolAssistant('parallel-calls', ['call-a', 'call-b', 'call-c']) }, { surfaceOp: 'append' }).seq;
      for (const callId of ['call-a', 'call-b', 'call-c']) {
        parallelResults.push(session.append('tool/result', { turn: 1, step,
          message: resultMessage('result-' + callId, callId, 'result ' + callId) }, { surfaceOp: 'append' }).seq);
      }
    } else {
      session.append('assistant/message', { turn: 1, step, stream: [],
        message: text('a' + step, 'assistant', 'answer ' + step,
          { kind: 'model', provider: 'offline', model: 'fixture' }) }, { surfaceOp: 'append' });
    }
    session.append('step/end', { turn: 1, step });
  }
  session.append('turn/end', { turn: 1, reason: { kind: 'completed' } });

  session.append('turn/start', { turn: 2 });
  session.append('user/message', text('u2', 'user', 'open request', { kind: 'user' }), { surfaceOp: 'append' });
  session.append('step/start', { turn: 2, step: 1 });
  session.append('assistant/message', { turn: 2, step: 1, stream: [],
    message: text('a-open', 'assistant', 'open answer',
      { kind: 'model', provider: 'offline', model: 'fixture' }) }, { surfaceOp: 'append' });
  return { userSeq, bigCallSeq, bigResultSeq, parallelSeq, parallelResults };
}

test('page-out retains custom preview boundaries through both execution scans', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  session.append('turn/start', { turn: 1 });
  session.append('step/start', { turn: 1, step: 1 });
  for (let i = 0; i < 3; i++) session.append('assistant/message', { turn: 1, step: 1, stream: [],
    message: text('a' + i, 'assistant', String(i).repeat(1500),
      { kind: 'model', provider: 'offline', model: 'fixture' }) }, { surfaceOp: 'append' });
  session.append('step/end', { turn: 1, step: 1 });
  session.append('turn/end', { turn: 1, reason: { kind: 'completed' } });
  const options = { target_bytes: 2000, max_pages: 10, include_open: true, protect_recent_pages: 2 };
  const plan = await archive.pages(agent.id, options);
  assert.equal(plan.pages.length, 3);
  assert.equal((await archive.pages(agent.id)).pages.length, 1);
  const page = plan.pages[0];
  await assert.rejects(() => archive.pageOut(agent.id, page.page_id, { ...options, target_bytes: 0 }),
    { code: 'INVALID_INPUT' });
  const result = await archive.pageOut(agent.id, page.page_id, { ...options,
    expected_surface_generation: plan.surface_generation, request_id: 'custom-pages' });
  assert.equal(result.status, 'paged_out');
  const marker = session.snapshotEvents().find(event => event.surfaceOp?.op === 'replace');
  assert.deepEqual(marker.sourceEventSeqs, page.source_seqs);
  assert.equal(session.surface.nodes.includes(plan.pages[1].source_seqs[0]), true);
  assert.equal((await archive.pageOut(agent.id, page.page_id, options)).replayed, true);
});

test('idle host route pages out real AgentLoop history and rejects an active agent', async t => {
  const root = new Context();
  new SessionStore(root);
  new SessionProjectionRegistry(root);
  await root.plugin(SystemPrompt, {});
  await root.plugin(AgentRegistry); const agents = root.agents;
  const llm = new LlmRuntime(root);
  useNativeTools(new ToolRuntime(root));
  await root.plugin(AgentLoop, { maxParallelToolCalls: 10 });
  const requests = [];
  let pause = null, started = null;
  class OfflineAdapter extends LlmAdapter {
    async *stream() {
      if (pause) { started(); await pause; }
      yield { type: 'block-start', index: 0, blockType: 'text' };
      yield { type: 'text-delta', index: 0, text: 'offline response' };
      yield { type: 'block-end', index: 0, block: { type: 'text', text: 'offline response' } };
      yield { type: 'finish', reason: { kind: 'stop' } };
    }
  }
  llm.registerAdapter(['offline-pages'], new OfflineAdapter());
  root.on('llm/stream', (options, next) => { requests.push(structuredClone(options.messages)); return next(); });
  root.on('session/flush', () => {});
  const archive = createHistoryArchive(root);
  const handle = await agents.create({ sessionId: 'host-pages', meta: { cwd: tmpdir(), delegationDepth: 0 },
    agentOptions: { provider: 'offline-pages', model: 'fixture' } });
  t.after(async () => { await archive.dispose(); await handle.dispose(); await root.fiber.dispose(); });
  const agent = handle.agent;
  const handler = createHandler({ dbPath: join(tmpdir(), 'unused-pages.db'), namespace: 'test' }, {},
    null, null, null, null, null, null, null, null, archive);
  async function post(path, body) {
    const listeners = new Map();
    const request = { method: 'POST', url: '/vctx/history/' + path,
      headers: { host: 'localhost', origin: 'http://localhost' },
      on(event, fn) { listeners.set(event, fn); }, destroy() {} };
    let status, result;
    const response = { writeHead(value) { status = value; }, end(value) { result = JSON.parse(value); } };
    queueMicrotask(() => { listeners.get('data')?.(Buffer.from(JSON.stringify({ session: agent.id, ...body })));
      listeners.get('end')?.(); });
    await handler(request, response);
    return { status, ...result };
  }
  for (let i = 1; i <= 3; i++) {
    agent.followup(text('input-' + i, 'user', ('old page ' + i).repeat(80), { kind: 'user' }));
    await agent.whenIdle();
  }
  const options = { target_bytes: 2000 };
  let preview = await post('pages', options);
  assert.equal(preview.status, 200);
  const pageId = preview.result.pages[0].page_id;
  let resume;
  pause = new Promise(resolve => { resume = resolve; });
  const entered = new Promise(resolve => { started = resolve; });
  agent.followup(text('active', 'user', 'running request', { kind: 'user' }));
  await entered;
  let busy;
  const before = agent.session.seq;
  try { busy = await post('page-out', { ...options, page_id: pageId }); }
  finally { pause = null; resume(); }
  assert.equal(busy.status, 409);
  assert.equal(busy.error_code, 'BUSY');
  assert.equal(agent.session.seq, before);
  await agent.whenIdle();
  preview = await post('pages', options);
  const body = { ...options, page_id: pageId, expected_surface_generation: preview.result.surface_generation,
    request_id: 'idle-host-page' };
  const out = await post('page-out', body);
  assert.equal(out.status, 200);
  assert.equal(out.result.status, 'paged_out');
  assert.equal((await post('page-out', body)).result.replayed, true);
  agent.followup(text('next', 'user', 'next request', { kind: 'user' }));
  await agent.whenIdle();
  const sent = JSON.stringify(requests.at(-1));
  assert.ok(sent.includes(out.result.ref));
  assert.equal(sent.includes('old page 1'.repeat(80)), false);
  assert.ok(sent.includes('old page 2'.repeat(80)));
});

test('segmentHistoryPages builds bounded pages without mutating the session', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  const ids = buildSession(session);
  const surface = [...session.surface.nodes];
  const beforeSeq = session.seq;

  const plan = segmentHistoryPages(session, { target_bytes: 32 * 1024, include_open: false });
  assert.equal(plan.format, 'vctx-history-pages-v1');
  assert.match(plan.surface_generation, /^sha256:[a-f0-9]{64}$/);
  assert.ok(plan.pages.length > 0);
  for (const page of plan.pages) {
    assert.equal(page.turn, 1);
    assert.equal(page.sealed, true);
    const start = surface.indexOf(page.source_seqs[0]);
    assert.notEqual(start, -1);
    assert.deepEqual(surface.slice(start, start + page.source_seqs.length), page.source_seqs);
    assert.ok(page.bytes > 0);
  }

  const parallelPage = plan.pages.find(page => page.source_seqs.includes(ids.parallelSeq));
  assert.ok(parallelPage);
  assert.equal(parallelPage.tool_balanced, true);
  assert.equal(parallelPage.opaque, false);
  for (const seq of ids.parallelResults) assert.ok(parallelPage.source_seqs.includes(seq));
  for (const page of plan.pages) {
    if (page === parallelPage) continue;
    for (const seq of ids.parallelResults) assert.equal(page.source_seqs.includes(seq), false);
  }

  const oversizePage = plan.pages.find(page => page.source_seqs.includes(ids.bigResultSeq));
  assert.ok(oversizePage);
  assert.equal(oversizePage.oversize, true);
  assert.equal(oversizePage.kind, 'oversize');
  assert.ok(oversizePage.source_seqs.includes(ids.bigCallSeq));

  const again = segmentHistoryPages(session, { target_bytes: 32 * 1024, include_open: false });
  assert.deepEqual(again.pages.map(page => page.page_id), plan.pages.map(page => page.page_id));

  const openPlan = segmentHistoryPages(session, { target_bytes: 32 * 1024, include_open: true });
  const openPage = openPlan.pages.find(page => page.turn === 2);
  assert.ok(openPage);
  assert.equal(openPage.sealed, false);
  assert.equal(openPlan.pages.some(page => page.turn === 2 && page.sealed), false);

  const viaArchive = await archive.pages(agent.id, { target_bytes: 32 * 1024 });
  assert.equal(viaArchive.format, plan.format);
  assert.deepEqual(viaArchive.pages.map(page => page.page_id), plan.pages.map(page => page.page_id));
  assert.equal(session.seq, beforeSeq);
  assert.deepEqual([...session.surface.nodes], surface);
  await assert.rejects(() => archive.pages(agent.id, { target_bytes: 0 }), { code: 'INVALID_INPUT' });
});

test('a replacement node makes its affected turn opaque', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  session.append('turn/start', { turn: 1 });
  const userSeq = session.append('user/message', text('u1', 'user', 'request', { kind: 'user' }), { surfaceOp: 'append' }).seq;
  session.append('step/start', { turn: 1, step: 1 });
  session.append('assistant/message', { turn: 1, step: 1, stream: [],
    message: text('a1', 'assistant', 'answer', { kind: 'model', provider: 'offline', model: 'fixture' }) },
  { surfaceOp: 'append' });
  session.append('step/end', { turn: 1, step: 1 });
  session.append('turn/end', { turn: 1, reason: { kind: 'completed' } });
  session.append('user/message', { id: 'marker', role: 'user', source: { kind: 'vcontext-history' },
    content: [{ type: 'text', text: '[VContext archived conversation]' }] },
  { surfaceOp: { op: 'replace', startSeq: userSeq, endSeq: userSeq }, sourceEventSeqs: [userSeq] });

  const plan = segmentHistoryPages(session, { target_bytes: 32 * 1024, include_open: true });
  assert.ok(plan.pages.length > 0);
  assert.ok(plan.pages.every(page => page.opaque === true && page.tool_balanced === false));
  assert.ok(plan.pages.every(page => page.kind === 'opaque'));
  const opaquePlan = await archive.pages(agent.id, { include_open: true, protect_recent_pages: 0 });
  const opaquePage = opaquePlan.pages.find(page => page.opaque);
  assert.ok(opaquePage);
  await assert.rejects(() => archive.pageOut(agent.id, opaquePage.page_id, { protect_recent_pages: 0 }), { code: 'INVALID_INPUT' });
});

test('manual page-out writes one marker, is idempotent, and lists the page', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  buildSession(session);
  const beforeSeq = session.seq;
  const plan = await archive.pages(agent.id, { target_bytes: 32 * 1024, protect_recent_pages: 2 });
  assert.ok(plan.quota_trial);
  assert.ok(Number.isSafeInteger(plan.quota_trial.total_bytes));
  assert.ok(plan.quota_trial.protected_pages >= 2);
  const page = plan.pages.find(item => item.turn === 1 && item.step === 1);
  assert.ok(page);
  const protectedPage = plan.pages.at(-1);
  await assert.rejects(() => archive.pageOut(agent.id, protectedPage.page_id, { request_id: 'protected-1' }), { code: 'PROTECTED' });
  await assert.rejects(() => archive.pageOut(agent.id, page.page_id, {
    expected_surface_generation: 'sha256:' + '0'.repeat(64), request_id: 'stale-1',
  }), { code: 'CHANGED' });
  assert.equal(session.seq, beforeSeq);

  const result = await archive.pageOut(agent.id, page.page_id, {
    expected_surface_generation: plan.surface_generation, request_id: 'page-out-1',
  });
  assert.equal(result.status, 'paged_out');
  assert.equal(result.replayed, false);
  assert.match(result.ref, /^vctx:\/\/history\/[a-f0-9]{16}\/\d+$/);
  assert.ok(session.seq > beforeSeq);
  const marker = session.snapshotEvents().find(event => event.surfaceOp?.op === 'replace');
  assert.ok(marker);
  assert.deepEqual(marker.sourceEventSeqs, page.source_seqs);
  const list = await archive.pageList(agent.id);
  assert.equal(list.total, 1);
  assert.equal(list.pages[0].page_id, page.page_id);
  assert.equal(list.pages[0].ref, result.ref);
  assert.equal(list.pages[0].turn, 1);
  assert.equal(list.pages[0].step, 1);
  const read = await archive.read(agent.id, result.ref);
  assert.ok(read.content.includes('answer 1'));

  const replay = await archive.pageOut(agent.id, page.page_id, { request_id: 'page-out-1' });
  assert.equal(replay.replayed, true);
  assert.equal(replay.ref, result.ref);
  assert.equal(session.snapshotEvents().filter(event => event.surfaceOp?.op === 'replace').length, 1);

  const after = await archive.pages(agent.id, { target_bytes: 32 * 1024, protect_recent_pages: 2 });
  assert.equal(after.pages.some(item => item.page_id === page.page_id), false);
  assert.ok(after.quota_trial);
});

function appendSimpleTurn(session, turn) {
  session.append('turn/start', { turn });
  session.append('user/message', text('u-' + turn, 'user', 'request ' + turn, { kind: 'user' }),
    { surfaceOp: 'append' });
  session.append('step/start', { turn, step: 1 });
  session.append('assistant/message', { turn, step: 1, stream: [],
    message: text('a-' + turn, 'assistant', 'answer ' + turn,
      { kind: 'model', provider: 'offline', model: 'fixture' }) }, { surfaceOp: 'append' });
  session.append('step/end', { turn, step: 1 });
  session.append('turn/end', { turn, reason: { kind: 'completed' } });
}

test('whole-turn archive leaves unrelated and future history pageable', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  for (let turn = 1; turn <= 4; turn++) appendSimpleTurn(session, turn);
  const archived = await archive.archive(agent.id, 1);
  assert.equal(archived.status, 'archived');
  for (let turn = 5; turn <= 6; turn++) appendSimpleTurn(session, turn);
  const plan = await archive.pages(agent.id);
  assert.deepEqual([...new Set(plan.pages.map(page => page.turn))], [4, 5, 6]);
  assert.ok(plan.pages.every(page => !page.opaque && page.tool_balanced && page.sealed));
  const result = await archive.pageOut(agent.id, plan.pages[0].page_id,
    { expected_surface_generation: plan.surface_generation });
  assert.equal(result.status, 'paged_out');
  assert.ok((await archive.read(agent.id, archived.ref)).content.includes('request 1'));
});

test('mixed-source replacement chains protect affected scopes without contaminating other turns', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  session.append('turn/start', { turn: 1 });
  const stepNodes = [];
  for (let step = 1; step <= 2; step++) {
    session.append('step/start', { turn: 1, step });
    const seqs = [];
    for (let i = 0; i < 3; i++) seqs.push(session.append('assistant/message', { turn: 1, step, stream: [],
      message: text(`a-${step}-${i}`, 'assistant', 'answer',
        { kind: 'model', provider: 'offline', model: 'fixture' }) }, { surfaceOp: 'append' }).seq);
    stepNodes.push(seqs);
    session.append('step/end', { turn: 1, step });
  }
  session.append('turn/end', { turn: 1, reason: { kind: 'completed' } });
  const sources = [stepNodes[0].at(-1), stepNodes[1][0]];
  const replace = seqs => session.append('user/message', text('replacement-' + session.seq, 'user', 'marker',
    { kind: 'vcontext-history' }), { surfaceOp: { op: 'replace', startSeq: seqs[0], endSeq: seqs.at(-1) },
    sourceEventSeqs: seqs }).seq;
  const marker = replace(sources);
  replace([marker]);
  appendSimpleTurn(session, 2);
  appendSimpleTurn(session, 3);
  const plan = await archive.pages(agent.id);
  assert.ok(plan.pages.filter(page => page.turn === 2 || page.turn === 3)
    .every(page => !page.opaque && page.tool_balanced));
  // Remaining groups in a source step must stay opaque even through a
  // mixed-owner replacement chain; isolated markers never join other pages.
  const affected = plan.pages.filter(page => page.turn === 1);
  assert.equal(affected.length, 2);
  assert.ok(affected.every(page => page.opaque && !page.tool_balanced));
  await assert.rejects(() => archive.pageOut(agent.id, affected[0].page_id, { protect_recent_pages: 0 }),
    { code: 'INVALID_INPUT' });
  const nodes = [...session.surface.nodes];
  for (const page of plan.pages) {
    const start = nodes.indexOf(page.source_seqs[0]);
    assert.deepEqual(nodes.slice(start, start + page.source_seqs.length), page.source_seqs);
  }
});

test('truncated previews use complete history for recent-page protection and quota trials', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  for (let turn = 1; turn <= 3; turn++) appendSimpleTurn(session, turn);
  const full = await archive.pages(agent.id);
  const short = await archive.pages(agent.id, { max_pages: 2 });
  assert.equal(full.pages.length, 6);
  assert.equal(short.total_pages, 6);
  assert.equal(short.pages.length, 2);
  assert.equal(short.truncated, true);
  assert.equal(short.quota_trial.protected_pages, 0);
  assert.equal(short.quota_trial.eligible_pages, 2);
  for (const page of short.pages) {
    assert.equal(planHistoryPageOut(short, { page_id: page.page_id }).eligible, true);
    assert.equal(planHistoryPageOut(full, { page_id: page.page_id }).eligible, true);
  }
  assert.equal(planHistoryPageOut(full, { page_id: full.pages.at(-1).page_id }).reason, 'PROTECTED');
  assert.equal(planHistoryPageOut(short, { page_id: short.pages[0].page_id, protect_recent_pages: 6 }).reason,
    'PROTECTED');
  const result = await archive.pageOut(agent.id, short.pages[0].page_id,
    { max_pages: 2, expected_surface_generation: short.surface_generation });
  assert.equal(result.status, 'paged_out');
});

test('validated page-out receipts allow sequential paging of a user page and the same step', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  session.append('turn/start', { turn: 1 });
  session.append('user/message', text('u', 'user', 'request', { kind: 'user' }), { surfaceOp: 'append' });
  session.append('step/start', { turn: 1, step: 1 });
  for (let i = 0; i < 3; i++) {
    const callId = 'call-' + i;
    session.append('assistant/message', { turn: 1, step: 1, stream: [],
      message: toolAssistant('a-' + i, [callId]) }, { surfaceOp: 'append' });
    session.append('tool/result', { turn: 1, step: 1,
      message: resultMessage('r-' + i, callId, String(i).repeat(1500)) }, { surfaceOp: 'append' });
  }
  session.append('step/end', { turn: 1, step: 1 });
  session.append('turn/end', { turn: 1, reason: { kind: 'completed' } });
  const options = { target_bytes: 2000, protect_recent_pages: 0 };
  const initial = await archive.pages(agent.id, options);
  assert.equal(initial.pages.length, 4);
  for (let i = 0; i < initial.pages.length; i++) {
    const plan = await archive.pages(agent.id, options);
    assert.deepEqual(plan.pages.map(page => page.page_id), initial.pages.slice(i).map(page => page.page_id));
    assert.ok(plan.pages.every(page => !page.opaque && page.tool_balanced));
    const result = await archive.pageOut(agent.id, initial.pages[i].page_id,
      { ...options, expected_surface_generation: plan.surface_generation });
    assert.equal(result.status, 'paged_out');
    assert.ok((await archive.read(agent.id, result.ref)).content);
  }
  assert.equal((await archive.pages(agent.id, options)).pages.length, 0);
  assert.equal((await archive.pageList(agent.id)).total, 4);
});

test('a malformed page-out receipt still protects its affected source step', async t => {
  const fixture = createFixture();
  t.after(() => fixture.dispose());
  const { session, agent, archive } = fixture;
  session.append('turn/start', { turn: 1 });
  session.append('step/start', { turn: 1, step: 1 });
  const sources = [];
  for (let i = 0; i < 2; i++) sources.push(session.append('assistant/message', { turn: 1, step: 1, stream: [],
    message: text('a-' + i, 'assistant', 'answer', { kind: 'model', provider: 'offline', model: 'fixture' }) },
  { surfaceOp: 'append' }).seq);
  session.append('step/end', { turn: 1, step: 1 });
  session.append('turn/end', { turn: 1, reason: { kind: 'completed' } });
  const seq = session.seq;
  session.append('user/message', text('vctx-page-' + seq, 'user',
    '[VContext paged out history]\nref: vctx://history/fake/' + seq + '\nmeta: {"v":1,"kind":"page-out"}',
    { kind: 'vcontext-history' }), { surfaceOp: { op: 'replace', startSeq: sources[0], endSeq: sources[0] },
    sourceEventSeqs: [sources[0]] });
  const plan = await archive.pages(agent.id);
  assert.equal(plan.pages.length, 1);
  assert.equal(plan.pages[0].opaque, true);
  await assert.rejects(() => archive.pageOut(agent.id, plan.pages[0].page_id, { protect_recent_pages: 0 }),
    { code: 'INVALID_INPUT' });
});

