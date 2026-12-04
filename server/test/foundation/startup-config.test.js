import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import test from 'node:test';

const databaseUrl = 'postgresql://127.0.0.1/clubflow_fixture';

async function startEntryPoint(t, overrides = {}) {
  const secret = randomBytes(32).toString('hex');
  // Use only synthetic settings and bypass the CLI's developer .env loading.
  const env = {
    PORT: '0',
    JWT_SECRET: secret,
    DATABASE_URL: databaseUrl,
    UPLOAD_DIR: './uploads',
    APP_TODAY: '2026-11-16T08:00:00+07:00',
    DEMO_ENABLED: 'true',
    ...overrides,
  };
  if (process.env.SystemRoot) env.SystemRoot = process.env.SystemRoot;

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
      if (match) resolve({ port: Number(match[1]) });
    });
  });

  let timer;
  try {
    return await Promise.race([
      listening,
      closed.then(([code, signal]) => ({ code, signal, output: stdout + stderr, secret })),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('No startup decision within 10 seconds')), 10_000);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

function readUnknownRoute(port) {
  return fetch(`http://127.0.0.1:${port}/api/no-such-route`, { signal: AbortSignal.timeout(5000) });
}

test('startup serves HTTP with valid marking settings', async (t) => {
  const result = await startEntryPoint(t);
  assert.ok(result.port > 0, 'Expected the configured server to listen');
  const response = await readUnknownRoute(result.port);
  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type') ?? '', /^application\/json(?:\s*;|$)/i);
  assert.deepEqual(await response.json(), {
    error: { code: 'NOT_FOUND', message: 'Route not found.', fields: {} },
  });
});

const invalidSettings = [
  ['DATABASE_URL', undefined, 'is absent'],
  ['DATABASE_URL', 'https://127.0.0.1/clubflow_fixture', 'uses a non-PostgreSQL scheme'],
  ['UPLOAD_DIR', './src/uploads', 'is inside the source directory'],
  ['APP_TODAY', 'not-a-date', 'is not a date'],
  ['DEMO_ENABLED', 'maybe', 'is not a boolean'],
];

for (const [setting, value, description] of invalidSettings) {
  test(`startup rejects ${setting} when it ${description}`, async (t) => {
    const result = await startEntryPoint(t, { [setting]: value });
    if (result.port) {
      const response = await readUnknownRoute(result.port);
      await response.arrayBuffer();
      assert.fail(`Expected startup refusal for ${setting}; server answered HTTP ${response.status}`);
    }
    assert.equal(result.signal, null);
    assert.ok(Number.isInteger(result.code) && result.code !== 0, 'Expected a nonzero startup exit');
    assert.ok(result.output.includes(setting), 'Expected the diagnostic to name the invalid setting');
    assert.ok(!result.output.includes('clubflow_fixture'), 'Diagnostic disclosed the database URL');
    assert.ok(!result.output.includes(result.secret), 'Diagnostic disclosed the JWT secret');
  });
}
