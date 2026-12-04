import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createApp } from '../../src/app.js';
import { readConfig } from '../../src/config.js';
import { startHttpServer } from '../helpers/http.js';
import { createSeedFixture } from '../helpers/seed-fixture.js';

const seedData = JSON.parse(await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'));
const applicant = seedData.accounts.find(({ id }) => id === 'U-A');
const expectedUser = { id: 'U-A', name: 'Student A', role: 'Applicant' };
const credentials = { email: applicant.email, password: applicant.password };

async function readDemoState(pool) {
  const { rows } = await pool.query(
    'SELECT id, server_time, can_begin, next_application_number, (SELECT count(*)::int FROM applications) AS applications FROM campaigns',
  );
  assert.equal(rows.length, 1);
  return rows[0];
}

async function startLoginFixture(t) {
  const { pool, seed, uploadDir } = await createSeedFixture(t);
  await seed();
  const { rows } = await pool.query('SELECT id, name, role FROM accounts WHERE email = $1', [
    applicant.email,
  ]);
  assert.deepEqual(rows, [expectedUser], 'The isolated seed must contain the authorized account');
  const before = await readDemoState(pool);
  assert.equal(before.can_begin, true);
  assert.equal(before.next_application_number, 4);
  assert.equal(before.applications, 3);

  const config = { ...readConfig(), uploadDir, jwtSecret: randomBytes(32).toString('hex') };
  const origin = await startHttpServer(t, createApp({ pool, config }));
  const control = await fetch(new URL('/api/no-such-route', origin), { signal: AbortSignal.timeout(5_000) });
  assert.equal(control.status, 404);
  assert.deepEqual(await control.json(), {
    error: { code: 'NOT_FOUND', message: 'Route not found.', fields: {} },
  });
  return { origin, pool, before, jwtSecret: config.jwtSecret };
}

async function postLogin(origin, body) {
  const response = await fetch(new URL('/api/auth/login', origin), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    signal: AbortSignal.timeout(5_000),
  });
  assert.match(response.headers.get('content-type') ?? '', /^application\/json(?:\s*;|$)/i);
  return { status: response.status, body: await response.json() };
}

test('C2 signs in a seeded account with its current identity and an expiring HS256 token', async (t) => {
  const { origin, pool, before, jwtSecret } = await startLoginFixture(t);
  const startedAt = Math.floor(Date.now() / 1000);
  const response = await postLogin(
    origin,
    JSON.stringify({ ...credentials, email: applicant.email.toUpperCase() }),
  );
  const finishedAt = Math.floor(Date.now() / 1000);

  assert.deepEqual(await readDemoState(pool), before);
  assert.equal(
    response.status,
    200,
    'Valid seeded credentials must sign in (received ' + response.body.error?.code + ')',
  );
  assert.deepEqual(response.body.user, expectedUser);
  const { token } = response.body;
  assert.ok(typeof token === 'string' && /^[\w-]+\.[\w-]+\.[\w-]+$/.test(token), 'Expected a signed JWT');
  const [header, payload, signature] = token.split('.');
  assert.equal(JSON.parse(Buffer.from(header, 'base64url')).alg, 'HS256');

  const expectedSignature = createHmac('sha256', jwtSecret)
    .update(header + '.' + payload)
    .digest('base64url');
  assert.ok(signature === expectedSignature, 'The configured secret must verify the JWT signature');
  const claims = JSON.parse(Buffer.from(payload, 'base64url'));
  assert.equal(claims.sub, applicant.id);
  assert.ok(Number.isInteger(claims.iat) && claims.iat >= startedAt && claims.iat <= finishedAt);
  assert.ok(Number.isInteger(claims.exp) && claims.exp > claims.iat && claims.exp - claims.iat <= 86_400);
});

test('C2 rejects bad credentials and invalid login input without changing the demo state', async (t) => {
  const { origin, pool, before } = await startLoginFixture(t);
  const responses = [];
  for (const input of [
    JSON.stringify(credentials),
    JSON.stringify({ ...credentials, password: credentials.password + ' ' }),
    JSON.stringify({ ...credentials, email: 'unknown@clubflow.test' }),
    JSON.stringify({ ...credentials, role: 'Executive' }),
    '{',
  ]) {
    responses.push(await postLogin(origin, input));
  }

  assert.deepEqual(await readDemoState(pool), before);
  assert.deepEqual(
    responses.map(({ status, body }) => [status, body.error?.code ?? null]),
    [
      [200, null],
      [401, 'UNAUTHENTICATED'],
      [401, 'UNAUTHENTICATED'],
      [400, 'VALIDATION'],
      [400, 'VALIDATION'],
    ],
  );
  const rejectedCredentials = {
    error: { code: 'UNAUTHENTICATED', message: 'Invalid email or password.', fields: {} },
  };
  assert.deepEqual(responses[1].body, rejectedCredentials);
  assert.deepEqual(responses[2].body, rejectedCredentials);
  assert.equal(typeof responses[3].body.error.fields.role, 'string');
  assert.equal(typeof responses[4].body.error.fields.body, 'string');
});
