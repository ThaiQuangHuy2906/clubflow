import assert from 'node:assert/strict';
import test from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { campaignId, createSchedulingFixture, readSchedulingState } from './helpers.js';

// Stand-ins for the results module: it writes while it holds the campaign lock.
const writes = [
  [
    'CASE_ABSENT',
    "INSERT INTO decisions (campaign_id, application_id, case_status) VALUES ($1, 'A01', 'Absent')",
  ],
  ['RESULTS_PUBLISHED', 'UPDATE campaigns SET results_published_at = server_time WHERE id = $1'],
];

// True once another session waits for a lock that this one holds.
async function isBlocking(pool, holderId) {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const { rows } = await pool.query(
      'SELECT 1 FROM pg_stat_activity WHERE $1 = ANY(pg_blocking_pids(pid))',
      [holderId],
    );
    if (rows.length) return true;
    await delay(20);
  }
  return false;
}

test('R8 assessment waits for a concurrent absence or release and then refuses', async (t) => {
  for (const [expected, write] of writes) {
    const { request, pool } = await createSchedulingFixture(t, { stage: 'past-interviews' });
    // Sign in and prove access before the lock is taken.
    const control = await request('int-content', 'GET', '/api/interviews/IV-A01');
    assert.equal(control.body.canAssess, true);

    const holder = await pool.connect();
    let pending;
    try {
      await holder.query('BEGIN');
      const {
        rows: [{ pid }],
      } = await holder.query('SELECT pg_backend_pid() AS pid');
      await holder.query('SELECT 1 FROM campaigns WHERE id = $1 FOR UPDATE', [campaignId]);
      await holder.query(write, [campaignId]);
      pending = request('int-content', 'POST', '/api/interviews/IV-A01/assessment', { feedback: 'Late' });
      assert.ok(await isBlocking(pool, pid), 'The submission must wait for the campaign lock');
      await holder.query('COMMIT');
    } finally {
      holder.release();
    }

    const reply = await pending;
    assert.deepEqual([reply.status, reply.body.error?.code], [409, expected]);
    assert.equal((await readSchedulingState(pool)).assessments, null);
  }
});
