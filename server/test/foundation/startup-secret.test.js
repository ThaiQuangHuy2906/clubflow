import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import test from 'node:test';

async function observeStartup(t, secret) {
  // Start the real entry point directly so the CLI cannot load a developer's .env.
  const env = {
    PORT: '0',
    DATABASE_URL: 'postgresql://127.0.0.1/clubflow_fixture',
    UPLOAD_DIR: './uploads',
    APP_TODAY: '2026-11-16T08:00:00+07:00',
    DEMO_ENABLED: 'true',
  };
  if (process.env.SystemRoot) env.SystemRoot = process.env.SystemRoot;
  if (secret !== undefined) env.JWT_SECRET = secret;
  const child = spawn(process.execPath, ['src/index.js'], {
    cwd: new URL('../../', import.meta.url),
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });
  const closed = once(child, 'close');
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) child.kill();
    await closed;
  });

  let stdout = '';
  let stderr = '';
  child.stderr.setEncoding('utf8').on('data', (chunk) => {
    stderr += chunk;
  });
  const listening = new Promise((resolve) => {
    child.stdout.setEncoding('utf8').on('data', (chunk) => {
      stdout += chunk;
      const match = /^ClubFlow API listening on 0\.0\.0\.0:(\d+)\r?\n/m.exec(stdout);
      if (match) resolve(Number(match[1]));
    });
  });
  let timer;
  try {
    return await Promise.race([
      listening.then((port) => ({ port })),
      closed.then(([code, signal]) => ({ code, signal, output: stdout + stderr })),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('No startup decision within 10 seconds')), 10_000);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function readUnknownRoute(port) {
  return fetch(`http://127.0.0.1:${port}/api/no-such-route`, { signal: AbortSignal.timeout(5000) });
}

test('S2 a valid JWT_SECRET starts the real HTTP server', async (t) => {
  const result = await observeStartup(t, randomBytes(32).toString('hex'));
  assert.ok(result.port > 0, 'Expected a listening server');
  const response = await readUnknownRoute(result.port);
  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type') ?? '', /^application\/json(?:\s*;|$)/i);
  assert.deepEqual(await response.json(), {
    error: { code: 'NOT_FOUND', message: 'Route not found.', fields: {} },
  });
});

for (const [label, secret] of [
  ['missing', undefined],
  ['empty', ''],
  ['whitespace-only', ' \t '],
]) {
  test(`S2 startup refuses JWT_SECRET when ${label}`, async (t) => {
    const result = await observeStartup(t, secret);
    if (result.port) {
      const response = await readUnknownRoute(result.port);
      await response.arrayBuffer();
      assert.fail(
        `Expected startup refusal for ${label} JWT_SECRET; server answered HTTP ${response.status}`,
      );
    }
    assert.equal(result.signal, null);
    assert.ok(Number.isInteger(result.code) && result.code !== 0, 'Expected nonzero startup exit');
    assert.match(result.output, /JWT_SECRET/);
    assert.ok(!result.output.includes('postgresql://'), 'Diagnostic disclosed the database URL');
  });
}
