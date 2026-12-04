import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const campaignId = 'CF-2026-01';
const window = { date: '2026-11-24', start: '09:00', end: '12:00' };
const slot0900 = '2026-11-24_0900_0920';
const slot0920 = '2026-11-24_0920_0940';
const slot0940 = '2026-11-24_0940_1000';

// A row that first-fit could place: all three direct-seed applicants selected 09:00 to 10:00.
function proposed(applicationId, applicant, position, slotId, interviewerId, roomId) {
  return {
    applicationId,
    applicantId: applicant[0],
    applicantName: applicant[1],
    positionId: position[0],
    positionName: position[1],
    availableSlotIds: [slot0900, slot0920, slot0940],
    slotId,
    interviewerId,
    roomId,
    status: 'Proposed',
    issues: [],
  };
}

async function readSchedulingState(pool) {
  const {
    rows: [state],
  } = await pool.query(
    `SELECT schedule_locked, results_revision,
            (SELECT count(*)::integer FROM schedules WHERE campaign_id = $1) AS schedules,
            (SELECT count(*)::integer FROM schedule_assignments WHERE campaign_id = $1) AS assignments,
            (SELECT count(*)::integer FROM interviews WHERE campaign_id = $1) AS interviews,
            (SELECT jsonb_agg(jsonb_build_array(id, status, screening_revision) ORDER BY id)
             FROM applications WHERE campaign_id = $1) AS applications
     FROM campaigns WHERE id = $1`,
    [campaignId],
  );
  return state;
}

test('R5 generates a first-fit preview in submission order with an ID tie-break and saves nothing', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t);
  const { token, user } = await login('exec');
  assert.equal(user.role, 'Executive');
  const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

  // Precondition only: screening belongs to the applications module, so shortlist in the database.
  const shortlisted = await pool.query(
    "UPDATE applications SET status = 'Shortlisted', screening_revision = 1 WHERE campaign_id = $1",
    [campaignId],
  );
  assert.equal(shortlisted.rowCount, 3);

  // Positive control: the same Executive token is accepted by an integrated protected route.
  const control = await fetch(new URL('/api/campaign/draft', baseUrl), {
    headers,
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(control.status, 200);

  const before = await readSchedulingState(pool);
  assert.deepEqual(
    [before.schedules, before.assignments, before.interviews, before.schedule_locked],
    [0, 0, 0, false],
  );

  const response = await fetch(new URL('/api/schedule/draft', baseUrl), {
    method: 'POST',
    headers,
    body: JSON.stringify({ action: 'generate', revision: 0, window }),
    signal: AbortSignal.timeout(5_000),
  });
  const body = await response.json();
  assert.deepEqual(
    [response.status, body.error?.code ?? null],
    [200, null],
    'The Executive must receive a generated preview',
  );
  assert.deepEqual(await readSchedulingState(pool), before, 'Generation must not persist anything');

  const studentA = ['U-A', 'Student A'];
  const studentB = ['U-B', 'Student B'];
  const content = ['content', 'Content'];
  const communications = ['comms', 'Communications'];
  // A03 was submitted first. The tied A01 and A02 follow in ID order, and Student A cannot overlap.
  assert.deepEqual(body, {
    state: 'Preview',
    revision: 0,
    window,
    rows: [
      proposed('A01', studentA, content, slot0900, 'I02', 'R-B'),
      proposed('A02', studentA, communications, slot0920, 'I01', 'R-A'),
      proposed('A03', studentB, content, slot0900, 'I01', 'R-A'),
    ],
    counts: { total: 3, proposed: 3, unassigned: 0, conflict: 0, confirmed: 0 },
  });
});
