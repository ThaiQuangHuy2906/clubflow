import { ApiError, validationError } from '../middleware/errors.js';
import { compareInstants } from './validation.js';

async function checkCampaignDates(client, campaignId, closesAt) {
  if (!closesAt) return;
  const {
    rows: [setup],
  } = await client.query(
    `SELECT to_char(interview_date + start_time, 'YYYY-MM-DD"T"HH24:MI:SS.US') || '+07:00' AS starts_at
     FROM interview_setups WHERE campaign_id = $1`,
    [campaignId],
  );
  if (setup && compareInstants(closesAt, setup.starts_at) >= 0) {
    throw validationError({ closesAt: 'Close before interviews begin.' });
  }
}

async function checkRetainedPositions(client, campaignId, positionIds) {
  const {
    rows: [references],
  } = await client.query(
    `SELECT EXISTS (
       SELECT 1 FROM applications WHERE campaign_id = $1 AND NOT (position_id = ANY($2::text[]))
       UNION ALL
       SELECT 1 FROM interviewer_qualifications WHERE campaign_id = $1 AND NOT (position_id = ANY($2::text[]))
     ) AS omitted`,
    [campaignId, positionIds],
  );
  if (references.omitted) throw new ApiError(409, 'IN_USE', 'A referenced position cannot be removed.');
}

export async function saveCampaign(client, campaignId, draft, publish) {
  const departments = draft.departments.map(({ id, name }, sort_order) => ({ id, name, sort_order }));
  const positions = draft.departments.flatMap((department) =>
    department.positions.map((position, sort_order) => ({
      ...position,
      department_id: department.id,
      sort_order,
    })),
  );
  const positionIds = positions.map(({ id }) => id);
  await checkCampaignDates(client, campaignId, draft.closesAt);
  if (publish) await checkRetainedPositions(client, campaignId, positionIds);
  const kinds = publish ? ['draft', 'published'] : ['draft'];

  // The snapshot foreign keys remove the selected old row lists while stable position IDs stay available.
  await client.query('DELETE FROM campaign_snapshots WHERE campaign_id = $1 AND kind = ANY($2::text[])', [
    campaignId,
    kinds,
  ]);
  await client.query(
    `INSERT INTO positions (campaign_id, id)
     SELECT $1, id FROM unnest($2::text[]) AS position(id)
     ON CONFLICT (campaign_id, id) DO NOTHING`,
    [campaignId, positionIds],
  );
  await client.query(
    `INSERT INTO campaign_snapshots
       (campaign_id, kind, name, host_club, description, instructions, opens_at, closes_at)
     SELECT $1, snapshot.kind, $3, $4, $5, $6, $7, $8
     FROM unnest($2::text[]) AS snapshot(kind)`,
    [
      campaignId,
      kinds,
      draft.name,
      draft.hostClub,
      draft.description,
      draft.instructions,
      draft.opensAt,
      draft.closesAt,
    ],
  );
  await client.query(
    `INSERT INTO departments (campaign_id, kind, id, name, sort_order)
     SELECT $1, snapshot.kind, d.id, d.name, d.sort_order
     FROM unnest($2::text[]) AS snapshot(kind)
     CROSS JOIN jsonb_to_recordset($3::jsonb) AS d(id text, name text, sort_order integer)`,
    [campaignId, kinds, JSON.stringify(departments)],
  );
  await client.query(
    `INSERT INTO snapshot_positions
       (campaign_id, kind, position_id, department_id, name, quota, description, requirements, sort_order)
     SELECT $1, snapshot.kind, p.id, p.department_id, p.name, p.quota, p.description, p.requirements, p.sort_order
     FROM unnest($2::text[]) AS snapshot(kind)
     CROSS JOIN jsonb_to_recordset($3::jsonb) AS p(
       id text, department_id text, name text, quota integer, description text, requirements text, sort_order integer
     )`,
    [campaignId, kinds, JSON.stringify(positions)],
  );
  const {
    rows: [state],
  } = await client.query(
    `UPDATE campaigns SET can_begin = false WHERE id = $1
     RETURNING rtrim(rtrim(to_char(server_time AT TIME ZONE INTERVAL '7 hours',
               'YYYY-MM-DD"T"HH24:MI:SS.US'), '0'), '.') || '+07:00' AS "serverTime",
       EXISTS (SELECT 1 FROM campaign_snapshots WHERE campaign_id = $1 AND kind = 'published') AS published`,
    [campaignId],
  );
  return state;
}
