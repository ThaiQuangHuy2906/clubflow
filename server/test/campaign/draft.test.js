import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const { campaignId, campaign } = JSON.parse(
  await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'),
);

async function readSnapshot(pool, kind) {
  const {
    rows: [{ form }],
  } = await pool.query(
    `SELECT jsonb_build_object(
              'name', s.name, 'hostClub', s.host_club, 'description', s.description,
              'instructions', s.instructions, 'opensAt', s.opens_at, 'closesAt', s.closes_at,
              'departments', COALESCE((
                SELECT jsonb_agg(jsonb_build_object(
                  'id', d.id, 'name', d.name, 'positions', COALESCE((
                    SELECT jsonb_agg(jsonb_build_object(
                      'id', p.position_id, 'name', p.name, 'quota', p.quota,
                      'description', p.description, 'requirements', p.requirements
                    ) ORDER BY p.sort_order)
                    FROM snapshot_positions p
                    WHERE p.campaign_id = d.campaign_id AND p.kind = d.kind AND p.department_id = d.id
                  ), '[]'::jsonb)
                ) ORDER BY d.sort_order)
                FROM departments d WHERE d.campaign_id = s.campaign_id AND d.kind = s.kind
              ), '[]'::jsonb)
            ) AS form
     FROM campaign_snapshots s WHERE s.campaign_id = $1 AND s.kind = $2`,
    [campaignId, kind],
  );
  return form;
}

test('R1 saves an incomplete draft without changing the published snapshot', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t);
  const { token, user } = await login('exec');
  assert.equal(user.role, 'Executive');

  const publishedBefore = await readSnapshot(pool, 'published');
  assert.deepEqual(publishedBefore, campaign);
  assert.deepEqual(await readSnapshot(pool, 'draft'), campaign);

  const incomplete = {
    name: '',
    hostClub: campaign.hostClub,
    description: 'Work in progress.',
    instructions: '',
    opensAt: '',
    closesAt: '',
    departments: [
      {
        id: 'media',
        name: '',
        positions: [{ id: 'content', name: '', quota: null, description: '', requirements: '' }],
      },
      { id: 'operations', name: '', positions: [] },
    ],
  };
  const response = await fetch(new URL('/api/campaign/draft', baseUrl), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify(incomplete),
    signal: AbortSignal.timeout(5_000),
  });
  assert.match(response.headers.get('Content-Type') ?? '', /^application\/json\b/i);
  const envelope = await response.json();

  assert.deepEqual(await readSnapshot(pool, 'published'), publishedBefore);
  assert.equal(
    response.status,
    200,
    'Executive draft save must accept incomplete fields (received ' +
      (envelope.error?.code ?? 'success') +
      ')',
  );
  assert.equal(envelope.campaignId, campaignId);
  assert.equal(envelope.published, true);
  assert.deepEqual(envelope.draft, incomplete);
  assert.deepEqual(await readSnapshot(pool, 'draft'), incomplete);
});
