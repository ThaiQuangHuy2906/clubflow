import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assignment,
  createSchedulingFixture,
  fullWindow,
  readSchedulingState,
  slot,
} from '../scheduling/helpers.js';

async function prepareDraft(t, closesAt) {
  const { request, pool } = await createSchedulingFixture(t, { stage: 'reviewed' });
  const draft = await request('exec', 'GET', '/api/campaign/draft');
  assert.equal(draft.status, 200);
  const publication = await request('exec', 'POST', '/api/campaign/publication', {
    ...draft.body.draft,
    closesAt,
  });
  assert.equal(publication.status, 200);
  assert.equal(publication.body.serverTime, '2026-11-16T08:00:00+07:00');

  const saved = await request('exec', 'PUT', '/api/schedule', {
    revision: 0,
    window: fullWindow,
    assignments: [
      assignment('A01', slot('09:00', '09:20'), 'I01', 'R-A'),
      assignment('A02', slot('09:20', '09:40'), 'I02', 'R-B'),
    ],
  });
  assert.equal(saved.status, 200);
  assert.equal(saved.body.counts.proposed, 2);
  return { request, pool, revision: saved.body.revision };
}

test('R7 uses the exact published closing instant when confirming a schedule', async (t) => {
  const atClose = await prepareDraft(t, '2026-11-16T08:00:00+07:00');
  const confirmed = await atClose.request('exec', 'POST', '/api/schedule/confirmation', {
    revision: atClose.revision,
  });
  assert.equal(confirmed.status, 200);
  assert.equal(confirmed.body.state, 'Confirmed');

  const beforeClose = await prepareDraft(t, '2026-11-16T08:00:00.0000004+07:00');
  const campaign = await beforeClose.request(null, 'GET', '/api/campaign');
  assert.equal(campaign.status, 200);
  assert.equal(campaign.body.acceptingApplications, true);

  const before = await readSchedulingState(beforeClose.pool);
  const blocked = await beforeClose.request('exec', 'POST', '/api/schedule/confirmation', {
    revision: beforeClose.revision,
  });
  assert.deepEqual([blocked.status, blocked.body.error?.code], [409, 'CONFIRMATION_BLOCKED']);
  assert.deepEqual(blocked.body.error.fields, { deadline: 'Applications are still open.' });
  assert.deepEqual(await readSchedulingState(beforeClose.pool), before);
});
