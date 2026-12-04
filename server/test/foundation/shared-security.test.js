import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const { accounts } = JSON.parse(
  await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'),
);

test('S1 login accepts a bound email containing an apostrophe and denies a different address', async (t) => {
  const fixture = await createAppFixture(t);
  const { user } = await fixture.login('studentA');
  const { password } = accounts.find(({ id }) => id === user.id);
  const email = "o'brien@clubflow.test";
  await fixture.pool.query('UPDATE accounts SET email = $1 WHERE id = $2', [email, user.id]);
  const snapshot = 'SELECT id, email, role FROM accounts ORDER BY id';
  const before = (await fixture.pool.query(snapshot)).rows;

  async function signInWith(address) {
    return fetch(new URL('/api/auth/login', fixture.baseUrl), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: address, password }),
      signal: AbortSignal.timeout(5_000),
    });
  }

  const allowed = await signInWith(email.toUpperCase());
  assert.equal(allowed.status, 200);
  assert.deepEqual((await allowed.json()).user, user);
  const refused = await signInWith("o'briens@clubflow.test");
  assert.equal(refused.status, 401);
  assert.equal((await refused.json()).error.code, 'UNAUTHENTICATED');
  assert.deepEqual((await fixture.pool.query(snapshot)).rows, before);
});

test('S3 the protected demo route responds to the origin control without permitting a foreign origin', async (t) => {
  const fixture = await createAppFixture(t);
  const { token } = await fixture.login('exec');
  const endpoint = new URL('/api/demo/steps', fixture.baseUrl);
  const foreignOrigin = 'https://foundation-check.example';

  async function advance(origin) {
    return fetch(endpoint, {
      method: 'POST',
      headers: { Origin: origin, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'pastClose' }),
      signal: AbortSignal.timeout(5_000),
    });
  }

  const control = await advance(fixture.baseUrl.origin);
  assert.equal(control.status, 200);
  const expected = await control.json();
  assert.equal(expected.serverTime, '2026-11-21T00:00:00+07:00');
  const stateQuery = 'SELECT server_time, can_begin, next_application_number FROM campaigns';
  const before = (await fixture.pool.query(stateQuery)).rows;

  const foreign = await advance(foreignOrigin);
  await foreign.arrayBuffer();
  const preflight = await fetch(endpoint, {
    method: 'OPTIONS',
    headers: {
      Origin: foreignOrigin,
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'authorization,content-type',
    },
    signal: AbortSignal.timeout(5_000),
  });
  await preflight.arrayBuffer();
  for (const response of [foreign, preflight]) {
    assert.equal(response.headers.get('access-control-allow-origin'), null);
    assert.equal(response.headers.get('access-control-allow-credentials'), null);
  }
  assert.deepEqual((await fixture.pool.query(stateQuery)).rows, before);
});
