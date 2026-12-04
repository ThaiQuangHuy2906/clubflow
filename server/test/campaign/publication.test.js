import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const { campaignId, campaign } = JSON.parse(
  await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'),
);

async function readCampaignState(pool) {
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

async function publish(baseUrl, token, form) {
  const response = await fetch(new URL('/api/campaign/publication', baseUrl), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify(form),
    signal: AbortSignal.timeout(5_000),
  });
  assert.match(response.headers.get('Content-Type') ?? '', /^application\/json\b/i);
  return { status: response.status, body: await response.json() };
}

function outcome(label, { status, body }) {
  const fields = Object.entries(body.error?.fields ?? {});
  for (const [field, message] of fields) {
    assert.ok(typeof message === 'string' && message.trim(), field + ' must have a validation message');
  }
  return [label, status, body.error?.code ?? null, fields.map(([field]) => field).sort()];
}

test('R1 rejects invalid publication without changing either snapshot and publishes a valid form', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t);
  const { token, user } = await login('exec');
  assert.equal(user.role, 'Executive');

  const before = await readCampaignState(pool);
  assert.equal(before.schedule_locked, false);
  assert.equal(before.can_begin, true);
  assert.deepEqual(
    before.snapshots.map(({ kind, name }) => [kind, name]),
    [
      ['draft', campaign.name],
      ['published', campaign.name],
    ],
  );

  const complete = globalThis.structuredClone(campaign);
  complete.name = 'Autumn recruitment publication';
  const content = complete.departments[0].positions[0];
  assert.equal(content.id, 'content');
  content.quota += 1;

  const missingName = { ...complete };
  delete missingName.name;
  const invertedDates = { ...complete, closesAt: '2026-11-14T23:59:00+07:00' };
  const missingQuota = globalThis.structuredClone(complete);
  missingQuota.departments[0].positions[0].quota = null;

  const refusals = [];
  for (const [label, form] of [
    ['missing name', missingName],
    ['closing before opening', invertedDates],
    ['missing quota', missingQuota],
  ]) {
    const response = await publish(baseUrl, token, form);
    refusals.push(outcome(label, response));
    assert.deepEqual(await readCampaignState(pool), before, label + ' must preserve both saved snapshots');
  }

  const accepted = await publish(baseUrl, token, complete);
  assert.deepEqual(
    [...refusals, outcome('complete form', accepted)],
    [
      ['missing name', 400, 'VALIDATION', ['name']],
      ['closing before opening', 400, 'VALIDATION', ['closesAt']],
      ['missing quota', 400, 'VALIDATION', ['departments.media.positions.content.quota']],
      ['complete form', 200, null, []],
    ],
    'Publication must return field errors for invalid forms and accept the complete form',
  );
  assert.equal(accepted.body.campaignId, campaignId);
  assert.equal(accepted.body.published, true);
  assert.equal(accepted.body.draft.name, complete.name);

  const after = await readCampaignState(pool);
  assert.deepEqual(
    after.snapshots.map(({ kind, name }) => [kind, name]),
    [
      ['draft', complete.name],
      ['published', complete.name],
    ],
  );
  assert.deepEqual(
    after.positions
      .filter(({ position_id }) => position_id === content.id)
      .map(({ kind, quota }) => [kind, quota]),
    [
      ['draft', content.quota],
      ['published', content.quota],
    ],
  );
  assert.equal(after.can_begin, false);
  assert.deepEqual(after.server_time, before.server_time);
});
