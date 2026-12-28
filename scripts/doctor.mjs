import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolveConfig } from '../adapter/config.mjs';

const config = resolveConfig();
const require = createRequire(import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const python = spawnSync(config.python, ['--version'], { encoding: 'utf8', windowsHide: true, timeout: 10000 });
const versionOf = name => { try { return JSON.parse(readFileSync(require.resolve(name + '/package.json'), 'utf8')).version; } catch { return null; } };
const numericVersion = value => String(value).split('-')[0].split('.').map(Number);
const atLeast = (actual, minimum) => {
  const a = numericVersion(actual), b = numericVersion(minimum);
  for (let i = 0; i < 3; i += 1) if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0);
  return true;
};
const minimumNode = manifest.engines?.node?.match(/\d+(?:\.\d+){0,2}/)?.[0] ?? '0.0.0';
const sdkPackages = ['@deepseek-ai/cordis', '@deepseek-ai/dsh-llm', '@deepseek-ai/dsh-session', '@deepseek-ai/dsh-session-data', '@deepseek-ai/dsh-session-store', '@deepseek-ai/dsh-tools'];
const versions = Object.fromEntries(sdkPackages.map(name => [name, versionOf(name)]));
// DSH 0.x 的小版本是兼容边界；^0.3.0-rc.3 接受 0.3.x，拒绝 0.2.x 与 0.4.x。
const dshMinimum = manifest.engines?.dsh?.match(/\d+(?:\.\d+){2}(?:-[0-9A-Za-z.-]+)?/)?.[0] ?? '0.0.0';
const [requiredMajor, requiredMinor] = numericVersion(dshMinimum);
const sdkOk = Boolean(versions['@deepseek-ai/cordis']) && sdkPackages.filter(name => name !== '@deepseek-ai/cordis').every(name => {
  const version = versions[name];
  if (!version) return false;
  const [major, minor] = numericVersion(version);
  return major === requiredMajor && minor === requiredMinor && atLeast(version, dshMinimum);
});
const report = {
  node: { version: process.versions.node, required: manifest.engines?.node ?? null, ok: atLeast(process.versions.node, minimumNode) },
  python: { ok: python.status === 0 && /Python 3\.(1[0-9]|[2-9][0-9])\./.test(python.stdout || python.stderr || ''),
    version: (python.stdout || python.stderr || '').trim() || 'unavailable' },
  sdk: { ok: sdkOk, required: manifest.engines?.dsh ?? null, versions },
  context_integration: { optional: true, installed: Boolean(versionOf('dsh-context')) },
  database: { configured: true, modified: false },
};
console.log(JSON.stringify(report, null, 2));
process.exitCode = report.node.ok && report.python.ok && report.sdk.ok ? 0 : 1;
