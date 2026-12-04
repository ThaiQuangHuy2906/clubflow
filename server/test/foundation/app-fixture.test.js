import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

async function schemaFromEachConnection(pool) {
  const first = await pool.connect();
  let second;
  try {
    second = await pool.connect();
    const rows = await Promise.all(
      [first, second].map((client) =>
        client.query('SELECT current_schema() AS name, pg_backend_pid() AS backend'),
      ),
    );
    assert.notEqual(rows[0].rows[0].backend, rows[1].rows[0].backend);
    return rows.map(({ rows: [row] }) => row.name);
  } finally {
    first.release();
    second?.release();
  }
}

test('foundation isolates direct and reviewed fixtures on separate SQL schemas and private CV paths', async (t) => {
  const direct = await createAppFixture(t);
  const reviewed = await createAppFixture(t, { stage: 'reviewed' });
  const [directSchema, secondDirectSchema] = await schemaFromEachConnection(direct.pool);
  const [reviewedSchema, secondReviewedSchema] = await schemaFromEachConnection(reviewed.pool);
  assert.match(directSchema, /^pa4_seed_[0-9a-f]+$/);
  assert.match(reviewedSchema, /^pa4_seed_[0-9a-f]+$/);
  assert.equal(secondDirectSchema, directSchema);
  assert.equal(secondReviewedSchema, reviewedSchema);
  assert.notEqual(directSchema, reviewedSchema);
  assert.notEqual(direct.uploadDir, reviewed.uploadDir);
  assert.equal((await readdir(direct.uploadDir)).length, 3);
  assert.equal((await readdir(reviewed.uploadDir)).length, 3);

  const statusQuery = 'SELECT id, status, screening_revision FROM applications ORDER BY id';
  assert.deepEqual((await direct.pool.query(statusQuery)).rows, [
    { id: 'A01', status: 'Submitted', screening_revision: 0 },
    { id: 'A02', status: 'Submitted', screening_revision: 0 },
    { id: 'A03', status: 'Submitted', screening_revision: 0 },
  ]);
  assert.deepEqual((await reviewed.pool.query(statusQuery)).rows, [
    { id: 'A01', status: 'Shortlisted', screening_revision: 1 },
    { id: 'A02', status: 'Shortlisted', screening_revision: 1 },
    { id: 'A03', status: 'Rejected', screening_revision: 1 },
  ]);
  const { token } = await direct.login('exec');
  const response = await fetch(new URL('/api/demo/steps', direct.baseUrl), {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'pastClose' }),
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).serverTime, '2026-11-21T00:00:00+07:00');
  const {
    rows: [control],
  } = await reviewed.pool.query('SELECT server_time, schedule_locked FROM campaigns');
  assert.equal(control.server_time.toISOString(), '2026-11-16T01:00:00.000Z');
  assert.equal(control.schedule_locked, false);
});

test('foundation supplies the confirmed assignments and advances only the past-interviews fixture', async (t) => {
  const confirmed = await createAppFixture(t, { stage: 'confirmed' });
  const past = await createAppFixture(t, { stage: 'past-interviews' });
  const assignments = [
    { application_id: 'A01', interviewer_id: 'I01' },
    { application_id: 'A02', interviewer_id: 'I02' },
  ];
  const assignmentQuery = 'SELECT application_id, interviewer_id FROM interviews ORDER BY application_id';
  assert.deepEqual((await confirmed.pool.query(assignmentQuery)).rows, assignments);
  assert.deepEqual((await past.pool.query(assignmentQuery)).rows, assignments);
  const statusQuery = 'SELECT server_time, schedule_locked, results_revision FROM campaigns';
  assert.deepEqual((await confirmed.pool.query(statusQuery)).rows, [
    { server_time: new Date('2026-11-21T00:00:00+07:00'), schedule_locked: true, results_revision: 1 },
  ]);
  assert.deepEqual((await past.pool.query(statusQuery)).rows, [
    { server_time: new Date('2026-11-24T12:01:00+07:00'), schedule_locked: true, results_revision: 2 },
  ]);
  await confirmed.login('int-content');
  await past.login('int-comms');
});
