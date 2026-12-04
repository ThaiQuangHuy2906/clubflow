import assert from 'node:assert/strict';
import test from 'node:test';
import { campaignId, createSchedulingFixture, readSchedulingState } from './helpers.js';

const code = (reply) => [reply.status, reply.body.error?.code ?? null];
const privateNote = 'PA4 internal: verify the Content writing sample.';
const feedback = 'Clear writing and relevant examples.';

const contentInterview = {
  id: 'IV-A01',
  applicationId: 'A01',
  applicantName: 'Student A',
  positionId: 'content',
  positionName: 'Content',
  date: '2026-11-24',
  start: '09:00',
  end: '09:20',
  roomId: 'R-A',
  roomName: 'Room A',
  interviewerId: 'I01',
  canAssess: false,
  assessment: null,
};

const assess = (request, alias, id, body = { feedback }) =>
  request(alias, 'POST', '/api/interviews/' + id + '/assessment', body);

test('S4 shows each confirmed interview only to its assigned interviewer', async (t) => {
  const before = await createSchedulingFixture(t);
  const empty = await before.request('int-content', 'GET', '/api/interviews');
  assert.deepEqual(empty.body, {
    items: [],
    total: 0,
    confirmed: false,
    serverTime: '2026-11-16T08:00:00+07:00',
  });
  assert.deepEqual(code(await before.request('int-content', 'GET', '/api/interviews/IV-A01')), [
    404,
    'NOT_FOUND',
  ]);

  const { request } = await createSchedulingFixture(t, { stage: 'confirmed' });
  const list = await request('int-content', 'GET', '/api/interviews');
  assert.deepEqual(list.body, {
    items: [contentInterview],
    total: 1,
    confirmed: true,
    serverTime: '2026-11-21T00:00:00+07:00',
  });
  const own = await request('int-content', 'GET', '/api/interviews/IV-A01');
  assert.deepEqual(own.body, contentInterview);
  assert.deepEqual(
    (await request('int-comms', 'GET', '/api/interviews')).body.items.map(({ id }) => id),
    ['IV-A02'],
  );

  // Both interviewers are qualified for Content; only the assigned one has access.
  const denied = await request('int-comms', 'GET', '/api/interviews/IV-A01');
  assert.deepEqual(denied.body, {
    error: { code: 'FORBIDDEN', message: 'Access denied.', fields: {} },
  });
  assert.equal(denied.status, 403);
  for (const alias of ['exec', 'studentA']) {
    assert.deepEqual(code(await request(alias, 'GET', '/api/interviews')), [403, 'FORBIDDEN']);
    assert.deepEqual(code(await request(alias, 'GET', '/api/interviews/IV-A01')), [403, 'FORBIDDEN']);
  }
  assert.deepEqual(code(await request(null, 'GET', '/api/interviews/IV-A01')), [401, 'UNAUTHENTICATED']);
  for (const id of ['IV-A99', 'A01', '%00']) {
    const reply = await request('int-content', 'GET', '/api/interviews/' + id);
    assert.deepEqual(code(reply), [404, 'NOT_FOUND'], id);
    assert.equal(reply.body.error.message, 'Interview not found.');
  }
  for (const reply of [list, own, denied]) {
    assert.ok(!JSON.stringify(reply.body).includes(privateNote));
  }
});

test('R8 accepts one assessment from the assigned interviewer only after the interview ends', async (t) => {
  const { request, pool } = await createSchedulingFixture(t, { stage: 'confirmed' });
  const clock = (instant) =>
    pool.query('UPDATE campaigns SET server_time = $2 WHERE id = $1', [campaignId, instant]);

  await clock('2026-11-24T09:19:59+07:00');
  const early = await readSchedulingState(pool);
  assert.deepEqual(code(await assess(request, 'int-content', 'IV-A01')), [409, 'INTERVIEW_NOT_ENDED']);
  assert.deepEqual(await readSchedulingState(pool), early);

  // The end instant itself counts as ended.
  await clock('2026-11-24T09:20:00+07:00');
  assert.equal((await request('int-content', 'GET', '/api/interviews/IV-A01')).body.canAssess, true);
  const before = await readSchedulingState(pool);
  assert.deepEqual(code(await assess(request, 'int-comms', 'IV-A01')), [403, 'FORBIDDEN']);
  assert.deepEqual(code(await assess(request, 'exec', 'IV-A01')), [403, 'FORBIDDEN']);
  assert.deepEqual(code(await assess(request, 'int-content', 'IV-A99')), [404, 'NOT_FOUND']);
  // Scope is checked before the body, so another interviewer learns nothing from validation.
  assert.deepEqual(code(await assess(request, 'int-comms', 'IV-A01', {})), [403, 'FORBIDDEN']);
  for (const [body, field] of [
    [{}, 'feedback'],
    [{ feedback: '   ' }, 'feedback'],
    [{ feedback: 'x'.repeat(2001) }, 'feedback'],
    [{ feedback: 7 }, 'feedback'],
    [{ feedback: 'a\u0000b' }, 'feedback'],
    [{ feedback, decision: 'Pass' }, 'decision'],
    ['{', 'body'],
  ]) {
    const reply = await assess(request, 'int-content', 'IV-A01', body);
    assert.deepEqual(code(reply), [400, 'VALIDATION'], field);
    assert.ok(Object.keys(reply.body.error.fields).includes(field), field);
  }
  assert.deepEqual(await readSchedulingState(pool), before);

  // The limit counts code points after trimming.
  const longest = '\u{1F600}'.repeat(2000);
  const reply = await assess(request, 'int-content', 'IV-A01', { feedback: '  ' + longest + '  ' });
  assert.equal(reply.status, 201, JSON.stringify(reply.body));
  assert.deepEqual(reply.body, {
    ...contentInterview,
    assessment: { feedback: longest, submittedAt: '2026-11-24T09:20:00+07:00' },
  });
  const after = await readSchedulingState(pool);
  assert.deepEqual(
    after.decisions.map((row) => [row.application_id, row.decision, row.case_status]),
    [['A01', null, 'Attended']],
  );
  assert.equal(after.campaign.results_revision, before.campaign.results_revision + 1);
  assert.deepEqual((await request('int-content', 'GET', '/api/interviews/IV-A01')).body, reply.body);

  assert.deepEqual(code(await assess(request, 'int-content', 'IV-A01')), [409, 'ALREADY_ASSESSED']);
  assert.deepEqual(await readSchedulingState(pool), after);
});

test('R8 stores exactly one assessment when two submissions race', async (t) => {
  const { request, pool } = await createSchedulingFixture(t, { stage: 'past-interviews' });
  const before = await readSchedulingState(pool);

  const race = await Promise.all([
    assess(request, 'int-content', 'IV-A01', { feedback: 'First tab' }),
    assess(request, 'int-content', 'IV-A01', { feedback: 'Second tab' }),
  ]);
  assert.deepEqual(race.map(code).sort(), [
    [201, null],
    [409, 'ALREADY_ASSESSED'],
  ]);
  const after = await readSchedulingState(pool);
  assert.equal(after.assessments.length, 1);
  assert.equal(
    after.assessments[0].feedback,
    race.find(({ status }) => status === 201).body.assessment.feedback,
  );
  assert.equal(after.campaign.results_revision, before.campaign.results_revision + 1);
  // The other interview still waits for its own assessment.
  assert.equal((await request('int-comms', 'GET', '/api/interviews/IV-A02')).body.canAssess, true);
});

test('R8 refuses an assessment for an absent case or after final results', async (t) => {
  const { request, pool } = await createSchedulingFixture(t, { stage: 'past-interviews' });
  // Preconditions written by the results module.
  await pool.query(
    "INSERT INTO decisions (campaign_id, application_id, case_status) VALUES ($1, 'A01', 'Absent')",
    [campaignId],
  );
  const absent = await readSchedulingState(pool);
  assert.equal((await request('int-content', 'GET', '/api/interviews/IV-A01')).body.canAssess, false);
  assert.deepEqual(code(await assess(request, 'int-content', 'IV-A01')), [409, 'CASE_ABSENT']);
  assert.deepEqual(await readSchedulingState(pool), absent);

  await pool.query('UPDATE campaigns SET results_published_at = server_time WHERE id = $1', [campaignId]);
  const published = await readSchedulingState(pool);
  assert.equal((await request('int-comms', 'GET', '/api/interviews/IV-A02')).body.canAssess, false);
  assert.deepEqual(code(await assess(request, 'int-comms', 'IV-A02')), [409, 'RESULTS_PUBLISHED']);
  assert.deepEqual(await readSchedulingState(pool), published);
});
