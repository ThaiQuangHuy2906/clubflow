import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import jwt from 'jsonwebtoken';
import { createApp } from '../../src/app.js';
import { readConfig } from '../../src/config.js';
import { withTransaction } from '../../src/db/transaction.js';
import { startHttpServer } from '../helpers/http.js';
import { createSeedFixture } from '../helpers/seed-fixture.js';

const seedData = JSON.parse(await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'));
const initialClock = '2026-11-16T08:00:00+07:00';
const closeClock = '2026-11-21T00:00:00+07:00';
const interviewClock = '2026-11-24T12:01:00+07:00';

async function readDemoState(pool) {
  const { rows } = await pool.query(
    'SELECT campaigns.*, ' +
      'ARRAY(SELECT id FROM accounts ORDER BY id) AS accounts, ' +
      'ARRAY(SELECT account_id FROM applicant_profiles ORDER BY account_id) AS profiles, ' +
      'ARRAY(SELECT id FROM rooms ORDER BY id) AS rooms, ' +
      'ARRAY(SELECT kind FROM campaign_snapshots ORDER BY kind) AS snapshots, ' +
      'ARRAY(SELECT id FROM applications ORDER BY id) AS applications, ' +
      'ARRAY(SELECT status FROM applications ORDER BY id) AS application_statuses, ' +
      'ARRAY(SELECT cv_storage_key FROM applications ORDER BY id) AS cv_keys, ' +
      'ARRAY(SELECT id FROM availability_windows ORDER BY id) AS windows, ' +
      'ARRAY(SELECT interview_date::text FROM interview_setups) AS setup_dates, ' +
      'ARRAY(SELECT id FROM interviews ORDER BY id) AS interviews ' +
      'FROM campaigns',
  );
  assert.equal(rows.length, 1, 'The singleton campaign row must persist');
  return rows[0];
}

async function postJson(origin, path, data, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token !== undefined) headers.Authorization = 'Bearer ' + token;
  const response = await fetch(new URL(path, origin), {
    method: 'POST',
    headers,
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(5_000),
  });
  assert.match(response.headers.get('content-type') ?? '', /^application\/json(?:\s*;|$)/i);
  return { status: response.status, body: await response.json() };
}

function step(origin, action, token) {
  return postJson(origin, '/api/demo/steps', { action }, token);
}

function outcome(response) {
  return [response.status, response.body.error?.code ?? null];
}

async function signIn(origin, accountId) {
  const { id, name, role, email, password } = seedData.accounts.find((account) => account.id === accountId);
  const response = await postJson(origin, '/api/auth/login', { email, password });
  assert.equal(response.status, 200, 'The seeded account must sign in before testing demo actions');
  assert.deepEqual(response.body.user, { id, name, role });
  assert.ok(typeof response.body.token === 'string' && response.body.token.length > 0, 'Expected a token');
  return response.body.token;
}

async function startFixture(t) {
  const { pool, seed, uploadDir } = await createSeedFixture(t);
  await seed();
  const config = {
    ...readConfig(),
    uploadDir,
    demoEnabled: true,
    jwtSecret: randomBytes(32).toString('hex'),
  };
  const origin = await startHttpServer(t, createApp({ pool, config }));
  const before = await readDemoState(pool);
  assert.equal(before.server_time.toISOString(), new Date(initialClock).toISOString());
  assert.equal(before.can_begin, true);
  assert.equal(before.next_application_number, 4);
  assert.deepEqual(before.applications, ['A01', 'A02', 'A03']);
  return { origin, pool, config, before, seed };
}

test('S4 demo steps require a verified token and the current Executive role before changing state', async (t) => {
  const { origin, pool, config, before } = await startFixture(t);
  const executive = await signIn(origin, 'U-E');
  const applicant = await signIn(origin, 'U-A');
  const interviewer = await signIn(origin, 'I01');
  const options = { algorithm: 'HS256', subject: 'U-E', expiresIn: 60 };
  const refusedTokens = [
    ['missing token', undefined],
    ['malformed token', 'invalid-token'],
    ['wrong signature', jwt.sign({}, randomBytes(32), options)],
    ['expired token', jwt.sign({}, config.jwtSecret, { ...options, expiresIn: -1 })],
    ['wrong algorithm', jwt.sign({}, config.jwtSecret, { ...options, algorithm: 'HS384' })],
    ['missing expiry', jwt.sign({}, config.jwtSecret, { algorithm: 'HS256', subject: 'U-E' })],
    ['unknown subject', jwt.sign({}, config.jwtSecret, { ...options, subject: 'U-MISSING' })],
    ['Applicant', applicant],
    ['Interviewer', interviewer],
  ];
  const refusals = [];
  for (const [label, token] of refusedTokens) {
    const response = await step(origin, 'pastClose', token);
    refusals.push([label, ...outcome(response)]);
  }
  await pool.query('UPDATE accounts SET role = $1 WHERE id = $2', ['Applicant', 'U-E']);
  try {
    refusals.push(['former Executive', ...outcome(await step(origin, 'pastClose', executive))]);
  } finally {
    await pool.query('UPDATE accounts SET role = $1 WHERE id = $2', ['Executive', 'U-E']);
  }
  const disabled = await startHttpServer(t, createApp({ pool, config: { ...config, demoEnabled: false } }));
  refusals.push(['disabled demo', ...outcome(await step(disabled, 'pastClose', executive))]);
  const afterRefusals = await readDemoState(pool);
  const allowed = await step(origin, 'pastClose', executive);

  assert.deepEqual(afterRefusals, before, 'Every refused request must preserve the seeded campaign');
  assert.deepEqual(
    [...refusals, ['current Executive', ...outcome(allowed)]],
    [
      ['missing token', 401, 'UNAUTHENTICATED'],
      ['malformed token', 401, 'UNAUTHENTICATED'],
      ['wrong signature', 401, 'UNAUTHENTICATED'],
      ['expired token', 401, 'UNAUTHENTICATED'],
      ['wrong algorithm', 401, 'UNAUTHENTICATED'],
      ['missing expiry', 401, 'UNAUTHENTICATED'],
      ['unknown subject', 401, 'UNAUTHENTICATED'],
      ['Applicant', 403, 'FORBIDDEN'],
      ['Interviewer', 403, 'FORBIDDEN'],
      ['former Executive', 403, 'FORBIDDEN'],
      ['disabled demo', 404, 'NOT_FOUND'],
      ['current Executive', 200, null],
    ],
  );
  assert.deepEqual(allowed.body, { action: 'pastClose', serverTime: closeClock, canBegin: false });
  assert.deepEqual(await readDemoState(pool), {
    ...before,
    server_time: new Date(closeClock),
    can_begin: false,
  });
});

test('Demo clock advances in UTC+07:00 and changes the result revision only when an interview newly ends', async (t) => {
  const { origin, pool } = await startFixture(t);
  const executive = await signIn(origin, 'U-E');
  await withTransaction(pool, async (client) => {
    // Test preconditions for one saved and confirmed interview whose assessment is still pending.
    await client.query(
      "UPDATE applications SET status = CASE WHEN id = 'A01' THEN 'Shortlisted' ELSE 'Rejected' END, screening_revision = 1",
    );
    await client.query(
      'INSERT INTO schedules (campaign_id, revision, interview_date, start_time, end_time) VALUES ($1, 2, $2, $3, $4)',
      ['CF-2026-01', '2026-11-24', '09:00', '12:00'],
    );
    await client.query(
      'INSERT INTO schedule_assignments (campaign_id, application_id, slot_id, interviewer_id, room_id) VALUES ($1, $2, $3, $4, $5)',
      ['CF-2026-01', 'A01', '2026-11-24_0900_0920', 'I01', 'R-A'],
    );
    await client.query(
      'INSERT INTO interviews (campaign_id, id, application_id, interviewer_id, room_id, interview_date, start_time, end_time) ' +
        'VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
      ['CF-2026-01', 'IV-A01', 'A01', 'I01', 'R-A', '2026-11-24', '09:00', '09:20'],
    );
    await client.query(
      'UPDATE campaigns SET server_time = $1, schedule_locked = true, results_revision = 1, can_begin = false WHERE id = $2',
      [closeClock, 'CF-2026-01'],
    );
  });
  const before = await readDemoState(pool);
  assert.deepEqual(before.interviews, ['IV-A01']);

  const invalidAction = await step(origin, 'unsupported', executive);
  const unexpectedField = await postJson(
    origin,
    '/api/demo/steps',
    { action: 'pastInterviews', serverTime: initialClock },
    executive,
  );
  const afterInvalid = await readDemoState(pool);
  const equalClose = await step(origin, 'pastClose', executive);
  const advanced = await step(origin, 'pastInterviews', executive);
  const afterAdvance = await readDemoState(pool);
  const repeated = await step(origin, 'pastInterviews', executive);
  const backwards = await step(origin, 'pastClose', executive);
  const unavailable = await step(origin, 'beginCreation', executive);
  const final = await readDemoState(pool);

  assert.deepEqual(afterInvalid, before);
  assert.deepEqual(
    [invalidAction, unexpectedField, equalClose, advanced, repeated, backwards, unavailable].map(outcome),
    [
      [400, 'VALIDATION'],
      [400, 'VALIDATION'],
      [200, null],
      [200, null],
      [200, null],
      [409, 'CLOCK_BACKWARD'],
      [409, 'CREATION_UNAVAILABLE'],
    ],
  );
  assert.deepEqual(invalidAction.body.error.fields, { action: 'Choose a supported demo step.' });
  assert.deepEqual(Object.keys(unexpectedField.body.error.fields), ['serverTime']);
  assert.deepEqual(equalClose.body, { action: 'pastClose', serverTime: closeClock, canBegin: false });
  assert.deepEqual(advanced.body, { action: 'pastInterviews', serverTime: interviewClock, canBegin: false });
  assert.deepEqual(repeated.body, advanced.body);
  assert.deepEqual(afterAdvance, { ...before, server_time: new Date(interviewClock), results_revision: 2 });
  assert.deepEqual(
    final,
    afterAdvance,
    'Retries and refusals must preserve the committed clock and revision',
  );
});

test('Demo beginCreation clears the direct seed once under concurrent requests and preserves accounts and clock', async (t) => {
  const { origin, pool, before } = await startFixture(t);
  const executive = await signIn(origin, 'U-E');
  const attempts = await Promise.all([
    step(origin, 'beginCreation', executive),
    step(origin, 'beginCreation', executive),
  ]);
  const closed = await step(origin, 'pastClose', executive);
  const interviews = await step(origin, 'pastInterviews', executive);
  await signIn(origin, 'U-A');

  const statuses = attempts.map(outcome).sort(([left], [right]) => left - right);
  assert.deepEqual(
    [...statuses, outcome(closed), outcome(interviews)],
    [
      [200, null],
      [409, 'CREATION_UNAVAILABLE'],
      [409, 'CAMPAIGN_REQUIRED'],
      [409, 'SETUP_REQUIRED'],
    ],
  );
  assert.deepEqual(attempts.find(({ status }) => status === 200).body, {
    action: 'beginCreation',
    serverTime: initialClock,
    canBegin: false,
  });
  assert.deepEqual(await readDemoState(pool), {
    ...before,
    can_begin: false,
    next_application_number: 1,
    availability_locked: false,
    schedule_locked: false,
    results_revision: 0,
    results_published_at: null,
    snapshots: [],
    applications: [],
    application_statuses: [],
    cv_keys: [],
    windows: [],
    setup_dates: [],
    interviews: [],
  });
});

test('S5 demo creation removes only retired seed CVs after the reset commits', async (t) => {
  const { origin, pool, config, before, seed } = await startFixture(t);
  const { uploadDir } = config;
  const [executive, applicant] = await Promise.all([signIn(origin, 'U-E'), signIn(origin, 'U-A')]);
  const unrelated = '11111111-1111-4111-8111-111111111111.pdf';
  const pdf = await readFile(join(uploadDir, before.cv_keys[0]));
  await writeFile(join(uploadDir, unrelated), pdf, { flag: 'wx' });
  const expectedBefore = [...before.cv_keys, unrelated].sort();
  assert.deepEqual((await readdir(uploadDir)).sort(), expectedBefore);
  assert.deepEqual(outcome(await step(origin, 'beginCreation', applicant)), [403, 'FORBIDDEN']);
  assert.deepEqual(await readDemoState(pool), before);
  assert.deepEqual((await readdir(uploadDir)).sort(), expectedBefore);

  const reset = await step(origin, 'beginCreation', executive);
  assert.deepEqual(outcome(reset), [200, null]);
  assert.equal(reset.body.canBegin, false);
  assert.deepEqual((await readDemoState(pool)).cv_keys, []);
  assert.deepEqual(await readdir(uploadDir), [unrelated]);

  const restarted = await startHttpServer(t, createApp({ pool, config }));
  assert.deepEqual(outcome(await step(restarted, 'beginCreation', executive)), [409, 'CREATION_UNAVAILABLE']);
  assert.deepEqual(await readFile(join(uploadDir, unrelated)), pdf);

  await seed();
  const restored = await readDemoState(pool);
  assert.equal(restored.can_begin, true);
  assert.equal(restored.cv_keys.length, before.cv_keys.length);
  assert.ok(restored.cv_keys.every((key) => !before.cv_keys.includes(key)));
  assert.deepEqual((await readdir(uploadDir)).sort(), [...restored.cv_keys, unrelated].sort());
  for (const key of restored.cv_keys) assert.deepEqual(await readFile(join(uploadDir, key)), pdf);
});
