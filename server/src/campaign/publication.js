import { ApiError, validationError } from '../middleware/errors.js';
import { compareInstants } from './validation.js';

export async function publishCampaign(client, campaignId, draft) {
  const departments = draft.departments.map(({ id, name }, sort_order) => ({ id, name, sort_order }));
  const positions = draft.departments.flatMap((department) =>
    department.positions.map((position, sort_order) => ({
      ...position,
      department_id: department.id,
      sort_order,
    })),
  );
  const positionIds = positions.map(({ id }) => id);
  const {
    rows: [setup],
  } = await client.query(
    `SELECT to_char(interview_date + start_time, 'YYYY-MM-DD"T"HH24:MI:SS.US') || '+07:00' AS starts_at
     FROM interview_setups WHERE campaign_id = $1`,
    [campaignId],
  );
  if (setup && compareInstants(draft.closesAt, setup.starts_at) >= 0) {
    throw validationError({ closesAt: 'Close before interviews begin.' });
  }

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

  // The snapshot foreign keys remove both old row lists while stable position IDs stay available.
  await client.query('DELETE FROM campaign_snapshots WHERE campaign_id = $1', [campaignId]);
  await client.query(
    `INSERT INTO positions (campaign_id, id)
     SELECT $1, id FROM unnest($2::text[]) AS position(id)
     ON CONFLICT (campaign_id, id) DO NOTHING`,
    [campaignId, positionIds],
  );
  await client.query(
    `INSERT INTO campaign_snapshots
       (campaign_id, kind, name, host_club, description, instructions, opens_at, closes_at)
     SELECT $1, kinds.kind, $2, $3, $4, $5, $6, $7
     FROM (VALUES ('draft'), ('published')) AS kinds(kind)`,
    [
      campaignId,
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
     SELECT $1, kinds.kind, d.id, d.name, d.sort_order
     FROM (VALUES ('draft'), ('published')) AS kinds(kind)
     CROSS JOIN jsonb_to_recordset($2::jsonb) AS d(id text, name text, sort_order integer)`,
    [campaignId, JSON.stringify(departments)],
  );
  await client.query(
    `INSERT INTO snapshot_positions
       (campaign_id, kind, position_id, department_id, name, quota, description, requirements, sort_order)
     SELECT $1, kinds.kind, p.id, p.department_id, p.name, p.quota, p.description, p.requirements, p.sort_order
     FROM (VALUES ('draft'), ('published')) AS kinds(kind)
     CROSS JOIN jsonb_to_recordset($2::jsonb) AS p(
       id text, department_id text, name text, quota integer, description text, requirements text, sort_order integer
     )`,
    [campaignId, JSON.stringify(positions)],
  );
  const {
    rows: [{ server_time: serverTime }],
  } = await client.query(
    `UPDATE campaigns SET can_begin = false WHERE id = $1
     RETURNING rtrim(rtrim(to_char(server_time AT TIME ZONE INTERVAL '7 hours',
               'YYYY-MM-DD"T"HH24:MI:SS.US'), '0'), '.') || '+07:00' AS server_time`,
    [campaignId],
  );
  return serverTime;
}
