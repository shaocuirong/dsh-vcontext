// Regression for shipped examples on the real DSH 0.3 runtime:
// `npm run preview:dashboard` must import, boot on a free port, serve the
// workbench plus key /vctx HTTP endpoints, and shut down cleanly.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const SESSION = 'dashboard-preview';

function startPreview() {
  const child = spawn(process.execPath, ['examples/dashboard-preview.mjs'], {
    cwd: root,
    env: { ...process.env, PORT: '0' },
    stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
    windowsHide: true,
  });
  let stdout = '', stderr = '', exitInfo = null;
  child.stdout.setEncoding('utf8');
  child.stderr.setEncoding('utf8');
  child.stdout.on('data', chunk => { stdout += chunk; });
  child.stderr.on('data', chunk => { stderr += chunk; });
  const exited = new Promise(resolve => child.once('exit', (code, signal) => {
    exitInfo = { code, signal };
    resolve(exitInfo);
  }));
  const ready = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('dashboard preview did not print a listening URL within 30s')), 30_000);
    child.stdout.on('data', () => {
      const match = stdout.match(/Dashboard preview: (http:\/\/127\.0\.0\.1:\d+)/u);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    });
    exited.then(({ code, signal }) => {
      clearTimeout(timer);
      reject(new Error('dashboard preview exited before listening (code=' + code + ', signal=' + signal + ')'));
    });
  });
  // The example closes through its IPC hook because process.kill(SIGTERM) on
  // Windows terminates immediately without running signal handlers.
  async function stop() {
    if (!exitInfo) {
      if (child.connected) {
        try { child.send('vctx-preview-shutdown'); } catch { /* exit already in flight */ }
      }
      let timer;
      const closed = await Promise.race([
        exited,
        new Promise(resolve => { timer = setTimeout(() => resolve(null), 15_000); }),
      ]);
      clearTimeout(timer);
      if (!closed) {
        child.kill('SIGKILL');
        await exited;
        return { ...exitInfo, forced: true };
      }
    }
    return { ...exitInfo, forced: false };
  }
  const log = () => '\nstdout:\n' + stdout + '\nstderr:\n' + stderr;
  return { child, ready, stop, log };
}

async function getJson(url, init) {
  const response = await fetch(url, init);
  const text = await response.text();
  let body;
  try { body = JSON.parse(text); } catch { assert.fail('expected JSON from ' + url + ', got: ' + text.slice(0, 200)); }
  return { response, body };
}

test('dashboard-preview boots on DSH 0.3, serves the workbench over HTTP, and closes cleanly', { timeout: 60_000 }, async () => {
  const preview = startPreview();
  try {
    const base = await preview.ready;
    assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/u);

    const page = await fetch(base + '/');
    assert.equal(page.status, 200);
    assert.match(page.headers.get('content-type') ?? '', /^text\/html\b/u);
    const html = await page.text();
    assert.match(html, /上下文观察台 · 隔离预览/u);
    assert.match(html, /<div id="app"><\/div>/u);
    assert.match(html, /<script src="\/preview\.js"><\/script>/u);

    const bundleResponse = await fetch(base + '/preview.js');
    assert.equal(bundleResponse.status, 200);
    assert.match(bundleResponse.headers.get('content-type') ?? '', /javascript/u);
    const bundle = await bundleResponse.text();
    assert.ok(bundle.length > 100_000, 'preview bundle should contain the built dashboard UI, got ' + bundle.length + ' bytes');
    assert.match(bundle, /createRoot/u);

    const clientResponse = await fetch(base + '/client.js');
    assert.equal(clientResponse.status, 200);
    assert.match(clientResponse.headers.get('content-type') ?? '', /javascript/u);
    const client = await clientResponse.text();
    assert.ok(client.length > 1000, 'client bundle should not be empty');

    const health = await getJson(base + '/vctx/health?session=' + SESSION);
    assert.equal(health.response.status, 200);
    assert.equal(health.body.ok, true);
    assert.equal(health.body.worker?.running, true);

    const state = await getJson(base + '/vctx/state?session=' + SESSION);
    assert.equal(state.response.status, 200);
    assert.equal(state.body.ok, true);
    assert.equal(state.body.namespace, 'ui-preview');
    assert.equal(state.body.session, SESSION);

    const dashboardUrl = base + '/vctx/dashboard?session=' + SESSION + '&events=200';
    const initial = await getJson(dashboardUrl);
    assert.equal(initial.response.status, 200);
    assert.equal(initial.body.ok, true, initial.body.error);
    assert.equal(initial.body.namespace, 'ui-preview');
    assert.equal(initial.body.session, SESSION);
    const view = initial.body.dashboard;
    assert.ok(Array.isArray(view.pages) && view.pages.length > 0, 'dashboard should expose the seeded pages');
    assert.ok(view.workbench && Array.isArray(view.workbench.pages), 'dashboard should expose the workbench model');
    assert.ok(view.live_context && typeof view.live_context === 'object', 'dashboard should include the live context');
    assert.ok(view.activity && Array.isArray(view.activity.unavailable), 'dashboard should include the activity summary');

    // Preview actions mutate only the isolated in-memory session; same-origin POSTs are allowed.
    const sameOrigin = { origin: base };
    const newTurn = await getJson(base + '/preview/new', { method: 'POST', headers: sameOrigin });
    assert.equal(newTurn.response.status, 200);
    assert.equal(newTurn.body.ok, true);
    const afterNew = await getJson(dashboardUrl);
    assert.equal(afterNew.response.status, 200);
    assert.equal(afterNew.body.ok, true, afterNew.body.error);
    const evicted = await getJson(base + '/preview/out', { method: 'POST', headers: sameOrigin });
    assert.equal(evicted.response.status, 200);
    assert.equal(evicted.body.ok, true);
    const afterOut = await getJson(dashboardUrl);
    assert.equal(afterOut.response.status, 200);
    assert.equal(afterOut.body.ok, true, afterOut.body.error);
    assert.ok(afterOut.body.dashboard.pages.length > 0, 'preview should still expose pages after an action');

    const foreign = await getJson(base + '/preview/new', { method: 'POST', headers: { origin: 'http://foreign.invalid' } });
    assert.equal(foreign.response.status, 409);
    assert.equal(foreign.body.ok, false);

    const closed = await preview.stop();
    assert.equal(closed.forced, false, 'preview should shut down through its IPC close hook');
    assert.equal(closed.code, 0, 'preview should exit cleanly');
    assert.equal(closed.signal, null);
  } catch (error) {
    error.message += preview.log();
    throw error;
  } finally {
    if (preview.child.exitCode === null && preview.child.signalCode === null) await preview.stop();
  }
});
