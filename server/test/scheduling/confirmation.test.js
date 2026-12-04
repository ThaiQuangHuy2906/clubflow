import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assignment,
  createSchedulingFixture,
  fullWindow,
  readSchedulingState,
  seedSettings,
  slot,
} from './helpers.js';

const first = slot('09:00', '09:20');
const second = slot('09:20', '09:40');
const code = (reply) => [reply.status, reply.body.error?.code ?? null];
const valid = [assignment('A01', first, 'I01', 'R-A'), assignment('A02', second, 'I02', 'R-B')];

const confirm = (request, revision) => request('exec', 'POST', '/api/schedule/confirmation', { revision });

async function save(request, assignments, revision = 0) {
  const reply = await request('exec', 'PUT', '/api/schedule', {
    revision,
    window: fullWindow,
    assignments,
  });
  assert.equal(reply.status, 200, JSON.stringify(reply.body));
}

async function closeIntake(request) {
  const reply = await request('exec', 'POST', '/api/demo/steps', { action: 'pastClose' });
  assert.equal(reply.status, 200);
}

async function arrange(t, statuses = { A01: 'Shortlisted', A02: 'Shortlisted', A03: 'Rejected' }) {
  const fixture = await createSchedulingFixture(t);
  await fixture.screen(statuses);
  return fixture;
}

// The refusal names exactly these fields and leaves every saved value as it was.
async function assertBlocked(request, pool, revision, fields) {
  const before = await readSchedulingState(pool);
  const reply = await confirm(request, revision);
  assert.deepEqual(code(reply), [409, 'CONFIRMATION_BLOCKED']);
  assert.deepEqual(reply.body.error.fields, fields);
  assert.deepEqual(await readSchedulingState(pool), before);
  assert.equal(before.interviews, null);
}

test('R7 refuses confirmation while applications are still open and allows it after closing', async (t) => {
  const { request, pool } = await arrange(t);
  await save(request, valid);
  await assertBlocked(request, pool, 1, { deadline: 'Applications are still open.' });

  await closeIntake(request);
  const reply = await confirm(request, 1);
  assert.deepEqual(code(reply), [200, null]);
  assert.equal(reply.body.state, 'Confirmed');
});

test('R7 refuses confirmation while an application is unreviewed and revalidates the new shortlist', async (t) => {
  const { request, pool, screen } = await arrange(t, {
    A01: 'Shortlisted',
    A02: 'Shortlisted',
  });
  await save(request, valid);
  await closeIntake(request);
  await assertBlocked(request, pool, 1, { 'applications.A03.status': 'A03 still needs screening.' });

  // The older draft has no row for A03 once it is shortlisted.
  await screen({ A03: 'Shortlisted' });
  await assertBlocked(request, pool, 1, { 'assignments.A03': 'A03 has no assignment.' });
});

test('R7 refuses confirmation with an unassigned or ineligible shortlisted application', async (t) => {
  const { request, pool } = await arrange(t);
  await save(request, [valid[0], assignment('A02', null, null, null)]);
  await closeIntake(request);
  await assertBlocked(request, pool, 1, { 'assignments.A02': 'A02 has no assignment.' });

  // A draft that was valid when saved is checked again against the current setup.
  await save(request, valid, 1);
  const settings = seedSettings();
  settings.roomIds = ['R-A'];
  assert.equal((await request('exec', 'PUT', '/api/campaign/setup', settings)).status, 200);
  await assertBlocked(request, pool, 2, {
    'assignments.A02': 'A02: room R-B is not selected in interview setup.',
  });
});

test('R7 refuses overlapping assignments and names both applications and the shared resource', async (t) => {
  const { request, pool, screen } = await arrange(t, {
    A01: 'Shortlisted',
    A02: 'Rejected',
    A03: 'Shortlisted',
  });
  await closeIntake(request);

  await save(request, [assignment('A01', first, 'I01', 'R-A'), assignment('A03', first, 'I01', 'R-B')]);
  const interviewer = 'A01 and A03 overlap for interviewer I01.';
  await assertBlocked(request, pool, 1, { 'assignments.A01': interviewer, 'assignments.A03': interviewer });

  await save(request, [assignment('A01', first, 'I01', 'R-A'), assignment('A03', first, 'I02', 'R-A')], 1);
  const room = 'A01 and A03 overlap for room R-A.';
  await assertBlocked(request, pool, 2, { 'assignments.A01': room, 'assignments.A03': room });

  await screen({ A02: 'Shortlisted', A03: 'Rejected' });
  await save(request, [assignment('A01', first, 'I01', 'R-A'), assignment('A02', first, 'I02', 'R-B')], 2);
  const applicant = 'A01 and A02 overlap for applicant U-A.';
  await assertBlocked(request, pool, 3, { 'assignments.A01': applicant, 'assignments.A02': applicant });
});

test('R7 confirms the saved revision once, creates each interview and locks the campaign', async (t) => {
  const { request, pool } = await arrange(t);
  assert.deepEqual(code(await confirm(request, 0)), [409, 'DRAFT_REQUIRED']);
  await save(request, valid);
  await closeIntake(request);

  const before = await readSchedulingState(pool);
  assert.deepEqual(code(await confirm(request, 0)), [409, 'STALE_REVISION']);
  for (const [body, field] of [
    [{}, 'revision'],
    [{ revision: 1.5 }, 'revision'],
    [{ revision: 1, force: true }, 'force'],
  ]) {
    const reply = await request('exec', 'POST', '/api/schedule/confirmation', body);
    assert.deepEqual(code(reply), [400, 'VALIDATION'], field);
    assert.ok(Object.keys(reply.body.error.fields).includes(field), field);
  }
  for (const alias of ['studentA', 'int-content']) {
    const reply = await request(alias, 'POST', '/api/schedule/confirmation', { revision: 1 });
    assert.deepEqual(code(reply), [403, 'FORBIDDEN']);
  }
  assert.deepEqual(await readSchedulingState(pool), before);

  const race = await Promise.all([confirm(request, 1), confirm(request, 1)]);
  assert.deepEqual(race.map(code).sort(), [
    [200, null],
    [409, 'LOCKED'],
  ]);
  const { body } = race.find(({ status }) => status === 200);
  assert.deepEqual([body.state, body.revision], ['Confirmed', 2]);
  assert.deepEqual(body.counts, { total: 2, proposed: 0, unassigned: 0, conflict: 0, confirmed: 2 });

  const after = await readSchedulingState(pool);
  assert.deepEqual(
    after.interviews.map((row) => [
      row.id,
      row.application_id,
      row.interviewer_id,
      row.room_id,
      row.interview_date,
      row.start_time,
      row.end_time,
    ]),
    [
      ['IV-A01', 'A01', 'I01', 'R-A', '2026-11-24', '09:00:00', '09:20:00'],
      ['IV-A02', 'A02', 'I02', 'R-B', '2026-11-24', '09:20:00', '09:40:00'],
    ],
  );
  assert.deepEqual(
    [after.campaign.schedule_locked, after.campaign.results_revision, after.schedule.revision],
    [true, 1, 2],
  );
  assert.deepEqual((await request('exec', 'GET', '/api/schedule')).body, body);

  // Retries and later writes are refused by every writer that shares the lock.
  assert.deepEqual(code(await confirm(request, 2)), [409, 'LOCKED']);
  const locked = [
    ['PUT', '/api/schedule', { revision: 2, window: fullWindow, assignments: valid }],
    ['POST', '/api/schedule/draft', { action: 'generate', revision: 2, window: fullWindow }],
    ['PUT', '/api/campaign/setup', seedSettings()],
  ];
  for (const [method, path, form] of locked) {
    assert.deepEqual(code(await request('exec', method, path, form)), [409, 'LOCKED'], path);
  }
  const { draft } = (await request('exec', 'GET', '/api/campaign/draft')).body;
  assert.deepEqual(code(await request('exec', 'POST', '/api/campaign/publication', draft)), [409, 'LOCKED']);
  assert.deepEqual(await readSchedulingState(pool), after);
});

test('R7 leaves no partial interview when one insert of a confirmation fails', async (t) => {
  const { request, pool } = await arrange(t);
  await save(request, valid);
  await closeIntake(request);
  // Precondition inside this test's own schema: the second interview cannot be written.
  await pool.query(`
    CREATE FUNCTION refuse_second() RETURNS trigger LANGUAGE plpgsql AS
      $$ BEGIN RAISE EXCEPTION 'refused'; END $$;
    CREATE TRIGGER refuse_second BEFORE INSERT ON interviews
      FOR EACH ROW WHEN (NEW.application_id = 'A02') EXECUTE FUNCTION refuse_second();
  `);
  const before = await readSchedulingState(pool);

  const reply = await confirm(request, 1);
  assert.deepEqual(code(reply), [500, 'INTERNAL_ERROR']);
  assert.deepEqual(reply.body.error.fields, {});
  assert.deepEqual(await readSchedulingState(pool), before);

  await pool.query('DROP TRIGGER refuse_second ON interviews');
  assert.deepEqual(code(await confirm(request, 1)), [200, null]);
});
