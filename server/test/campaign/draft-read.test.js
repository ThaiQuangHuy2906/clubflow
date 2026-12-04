import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

async function readCampaignState(pool, campaignId) {
  const {
    rows: [state],
  } = await pool.query(
    `SELECT server_time, can_begin, schedule_locked,
            (SELECT jsonb_agg(to_jsonb(s) ORDER BY s.kind)
             FROM campaign_snapshots s WHERE s.campaign_id = $1) AS snapshots,
            (SELECT jsonb_agg(to_jsonb(d) ORDER BY d.kind, d.sort_order)
             FROM departments d WHERE d.campaign_id = $1) AS departments,
            (SELECT jsonb_agg(to_jsonb(p) ORDER BY p.kind, p.department_id, p.sort_order)
             FROM snapshot_positions p WHERE p.campaign_id = $1) AS positions
     FROM campaigns WHERE id = $1`,
    [campaignId],
  );
  return state;
}

async function readDraft(url, token) {
  const response = await fetch(url, {
    headers: { Authorization: 'Bearer ' + token },
    signal: AbortSignal.timeout(5_000),
  });
  assert.match(response.headers.get('Content-Type') ?? '', /^application\/json\b/i);
  return { status: response.status, body: await response.json() };
}

test('S4 lets the Executive reload the saved campaign draft and refuses Applicant access', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t);
  const executive = await login('exec');
  const applicant = await login('studentA');
  assert.equal(executive.user.role, 'Executive');
  assert.equal(applicant.user.role, 'Applicant');

  const draft = {
    name: '',
    hostClub: 'Student Creative Club',
    description: 'Unpublished editor changes.',
    instructions: '',
    opensAt: '',
    closesAt: '',
    departments: [
      {
        id: 'media',
        name: '',
        positions: [{ id: 'content', name: '', quota: null, description: '', requirements: '' }],
      },
    ],
  };
  const url = new URL('/api/campaign/draft', baseUrl);
  const save = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + executive.token },
    body: JSON.stringify(draft),
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(save.status, 200, 'Saving the incomplete draft must succeed before either read');
  const saved = await save.json();
  assert.equal(saved.campaignId, 'CF-2026-01');
  assert.equal(saved.published, true);
  assert.deepEqual(saved.draft, draft);

  const before = await readCampaignState(pool, saved.campaignId);
  assert.equal(before.snapshots.find(({ kind }) => kind === 'draft').description, draft.description);
  const allowed = await readDraft(url, executive.token);
  const denied = await readDraft(url, applicant.token);
  assert.deepEqual(await readCampaignState(pool, saved.campaignId), before);

  assert.deepEqual(
    [
      ['Executive', allowed.status, allowed.body.error?.code ?? null],
      ['Applicant', denied.status, denied.body.error?.code ?? null],
    ],
    [
      ['Executive', 200, null],
      ['Applicant', 403, 'FORBIDDEN'],
    ],
    'Draft GET must return the saved draft to the Executive and deny the Applicant',
  );
  assert.deepEqual(allowed.body, saved);
  assert.deepEqual(denied.body, { error: { code: 'FORBIDDEN', message: 'Access denied.', fields: {} } });
});
