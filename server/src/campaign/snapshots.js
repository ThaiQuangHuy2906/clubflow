import { ApiError, validationError } from '../middleware/errors.js';
import { compareInstants } from './validation.js';

const formatServerTime = `rtrim(rtrim(to_char(server_time AT TIME ZONE INTERVAL '7 hours',
                                'YYYY-MM-DD"T"HH24:MI:SS.US'), '0'), '.') || '+07:00'`;

async function readSnapshot(pool, kind, applicantId = null) {
  const {
    rows: [state],
  } = await pool.query(
    `SELECT snapshot.campaign_id AS "campaignId",
            CASE WHEN snapshot.campaign_id IS NOT NULL THEN jsonb_build_object(
              'name', snapshot.name, 'hostClub', snapshot.host_club, 'description', snapshot.description,
              'instructions', snapshot.instructions, 'opensAt', snapshot.opens_at, 'closesAt', snapshot.closes_at,
              'departments', COALESCE((
                SELECT jsonb_agg(jsonb_build_object(
                  'id', department.id, 'name', department.name,
                  'positions', COALESCE((
                    SELECT jsonb_agg(jsonb_build_object(
                      'id', position.position_id, 'name', position.name, 'quota', position.quota,
                      'description', position.description, 'requirements', position.requirements
                    ) ORDER BY position.sort_order)
                    FROM snapshot_positions position
                    WHERE position.campaign_id = department.campaign_id
                      AND position.kind = department.kind AND position.department_id = department.id
                  ), '[]'::jsonb)
                ) ORDER BY department.sort_order)
                FROM departments department
                WHERE department.campaign_id = snapshot.campaign_id AND department.kind = snapshot.kind
              ), '[]'::jsonb)
            ) END AS snapshot,
            EXISTS (SELECT 1 FROM campaign_snapshots
                    WHERE campaign_id = campaign.id AND kind = 'published') AS published,
            campaign.schedule_locked AS locked, ${formatServerTime} AS "serverTime",
            campaign.can_begin AS "canBegin",
            (SELECT jsonb_build_object(
               'studentName', profile.student_name, 'studentNumber', profile.student_number,
               'faculty', profile.faculty, 'email', profile.email, 'phone', profile.phone
             ) FROM applicant_profiles profile WHERE profile.account_id = $3) AS profile,
            CASE WHEN $3 IS NOT NULL AND snapshot.campaign_id IS NOT NULL THEN (
              SELECT jsonb_agg(jsonb_build_object(
                'id', offered.id, 'date', to_char(setup.interview_date, 'YYYY-MM-DD'),
                'start', to_char(offered.start_time, 'HH24:MI'), 'end', to_char(offered.end_time, 'HH24:MI')
              ) ORDER BY offered.start_time, offered.end_time, offered.id)
              FROM interview_setups setup
              JOIN availability_windows offered ON offered.campaign_id = setup.campaign_id
              WHERE setup.campaign_id = snapshot.campaign_id
            ) END AS "availabilityWindows"
     FROM campaigns campaign
     LEFT JOIN campaign_snapshots snapshot ON snapshot.campaign_id = campaign.id AND snapshot.kind = $2
     WHERE campaign.id = $1`,
    ['CF-2026-01', kind, applicantId],
  );
  if (!state) throw new Error('The campaign runtime row is missing.');
  return state;
}

export async function readCampaignDraft(pool) {
  const { campaignId, snapshot, published, locked, serverTime, canBegin } = await readSnapshot(pool, 'draft');
  return { campaignId, draft: snapshot, published, locked, serverTime, canBegin };
}

export async function readPublishedCampaign(pool, applicantId) {
  const { campaignId, snapshot, locked, serverTime, profile, availabilityWindows } = await readSnapshot(
    pool,
    'published',
    applicantId,
  );
  const campaign = snapshot ? { id: campaignId, ...snapshot } : null;
  const acceptingApplications =
    campaign !== null &&
    !locked &&
    compareInstants(campaign.opensAt, serverTime) <= 0 &&
    compareInstants(serverTime, campaign.closesAt) < 0;
  const result = { campaign, acceptingApplications };
  if (applicantId !== null) {
    result.profile = profile;
    result.availabilityWindows = availabilityWindows ?? [];
  }
  return result;
}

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
     RETURNING ${formatServerTime} AS "serverTime",
       EXISTS (SELECT 1 FROM campaign_snapshots WHERE campaign_id = $1 AND kind = 'published') AS published`,
    [campaignId],
  );
  return state;
}
