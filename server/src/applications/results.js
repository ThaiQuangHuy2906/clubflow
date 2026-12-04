import { requireCurrentRole } from '../middleware/auth.js';
import { ApiError, validationError } from '../middleware/errors.js';
import { publicationRevision, validateJson } from './screening.js';

const formatTime = (column) =>
  `rtrim(rtrim(to_char(${column} AT TIME ZONE INTERVAL '7 hours', 'YYYY-MM-DD"T"HH24:MI:SS.US'), '0'), '.') || '+07:00'`;

const cases = `
  SELECT a.id, a.position_id, coalesce(p.name, a.position_id) AS position_name,
    a.student_name, i.id AS interview_id, d.case_status AS handled, d.decision,
    ass.feedback, ${formatTime('ass.submitted_at')} AS assessed_at,
    coalesce((i.interview_date + i.end_time) AT TIME ZONE INTERVAL '7 hours' <= c.server_time, false) AS ended
  FROM applications a
  JOIN campaigns c ON c.id = a.campaign_id
  LEFT JOIN snapshot_positions p ON p.campaign_id = a.campaign_id
    AND p.kind = 'published' AND p.position_id = a.position_id
  LEFT JOIN interviews i ON c.schedule_locked
    AND i.campaign_id = a.campaign_id AND i.application_id = a.id
  LEFT JOIN assessments ass ON ass.campaign_id = i.campaign_id AND ass.interview_id = i.id
  LEFT JOIN decisions d ON d.campaign_id = i.campaign_id AND d.application_id = i.application_id
  WHERE a.status = 'Shortlisted'`;

function caseStatus(row) {
  if (!row.ended) return 'Scheduled';
  if (row.feedback !== null) return 'Attended';
  return row.handled ?? 'NeedsReview';
}

function resultRow(row) {
  return {
    applicationId: row.id,
    positionId: row.position_id,
    positionName: row.position_name,
    applicantName: row.student_name,
    interviewId: row.interview_id,
    caseStatus: caseStatus(row),
    assessment: row.feedback === null ? null : { feedback: row.feedback, submittedAt: row.assessed_at },
    decision: row.decision,
  };
}

async function resultsBoard(database) {
  const {
    rows: [board],
  } = await database.query(
    `WITH cases AS (${cases})
     SELECT c.results_revision AS revision, ${formatTime('c.results_published_at')} AS published_at,
       (SELECT coalesce(jsonb_agg(cases ORDER BY id COLLATE "C"), '[]'::jsonb)
        FROM cases WHERE interview_id IS NOT NULL) AS items
     FROM campaigns c`,
  );
  const items = board.items.map(resultRow);
  return { items, total: items.length, revision: board.revision, publishedAt: board.published_at };
}

function validateRead(request) {
  const fields = Object.create(null);
  for (const key of Object.keys(request.query)) fields[key] = 'Unexpected query parameter.';
  if (Number(request.get('Content-Length')) > 0 || request.get('Transfer-Encoding')) {
    fields.body = 'This request does not accept a body.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
}

export function readResults({ pool }) {
  return async (request, response) => {
    validateRead(request);
    response.set('Cache-Control', 'no-store').json(await resultsBoard(pool));
  };
}

export function saveResult({ config, lockCampaign, withTransaction }) {
  return async (request, response) => {
    const { decision, caseStatus: handling } = validateJson(request, ['decision', 'caseStatus']);
    const fields = {};
    if (decision !== undefined && !['Pass', 'Fail'].includes(decision))
      fields.decision = 'Choose Pass or Fail.';
    if (handling !== undefined && !['Attended', 'Absent'].includes(handling)) {
      fields.caseStatus = 'Choose Attended or Absent.';
    }
    if (Object.keys(fields).length) throw validationError(fields);
    const { id } = request.params;
    if (id.includes('\0')) throw new ApiError(404, 'NOT_FOUND', 'Application not found.');

    const item = await withTransaction(async (client) => {
      const campaign = await lockCampaign(client);
      await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, 'Executive');
      const exists = await client.query('SELECT id FROM applications WHERE campaign_id = $1 AND id = $2', [
        campaign.id,
        id,
      ]);
      if (!exists.rowCount) throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
      if (campaign.results_published_at) {
        throw new ApiError(409, 'RESULTS_PUBLISHED', 'Final results have been published.');
      }
      const {
        rows: [current],
      } = await client.query(`${cases} AND a.id = $1`, [id]);
      if (!current?.ended) {
        throw new ApiError(409, 'RESULT_NOT_READY', 'Wait until the confirmed interview ends.');
      }
      if (handling === 'Absent' && current.feedback !== null) {
        throw new ApiError(409, 'CASE_CONFLICT', 'An assessed interview cannot be marked absent.');
      }
      const next = {
        ...current,
        decision: decision ?? current.decision,
        handled: handling ?? current.handled,
      };
      if (next.decision !== current.decision || next.handled !== current.handled) {
        await client.query(
          `INSERT INTO decisions (campaign_id, application_id, decision, case_status)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (campaign_id, application_id) DO UPDATE SET
             decision = excluded.decision, case_status = excluded.case_status`,
          [campaign.id, id, next.decision, next.handled],
        );
      }
      if (next.decision !== current.decision || caseStatus(next) !== caseStatus(current)) {
        await client.query('UPDATE campaigns SET results_revision = results_revision + 1 WHERE id = $1', [
          campaign.id,
        ]);
      }
      return resultRow(next);
    });
    response.set('Cache-Control', 'no-store').json(item);
  };
}

export function publishResults({ config, lockCampaign, withTransaction }) {
  return async (request, response) => {
    const revision = publicationRevision(request);
    const board = await withTransaction(async (client) => {
      const campaign = await lockCampaign(client);
      await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, 'Executive');
      if (revision !== campaign.results_revision) {
        throw new ApiError(
          409,
          'STALE_REVISION',
          'Reload and review the current decisions before publishing.',
        );
      }
      if (campaign.results_published_at) return resultsBoard(client);

      const { rows } = await client.query(`${cases} ORDER BY a.id COLLATE "C"`);
      if (!rows.length) {
        throw new ApiError(409, 'NO_FINAL_RESULTS', 'No shortlisted applications have final results.');
      }
      const fields = {};
      if (!campaign.schedule_locked) fields.schedule = 'Confirm the interview schedule.';
      for (const row of rows) {
        const prefix = 'applications.' + row.id;
        if (!row.decision) fields[prefix + '.decision'] = 'Record a final decision.';
        if (!row.ended || caseStatus(row) === 'NeedsReview') {
          fields[prefix + '.caseStatus'] = 'Confirm how this interview was handled.';
        }
      }
      if (Object.keys(fields).length) {
        throw new ApiError(409, 'PUBLICATION_BLOCKED', 'Resolve the outstanding campaign results.', fields);
      }

      await client.query('UPDATE campaigns SET results_published_at = server_time WHERE id = $1', [
        campaign.id,
      ]);
      await client.query(
        `INSERT INTO notifications (campaign_id, id, application_id, owner_id, kind, result, created_at)
         SELECT a.campaign_id, 'N-' || a.id, a.id, a.applicant_id, 'resultPublished', d.decision, c.results_published_at
         FROM applications a
         JOIN decisions d ON d.campaign_id = a.campaign_id AND d.application_id = a.id
         JOIN campaigns c ON c.id = a.campaign_id
         WHERE a.campaign_id = $1 AND a.status = 'Shortlisted'`,
        [campaign.id],
      );
      return resultsBoard(client);
    });
    response.set('Cache-Control', 'no-store').json(board);
  };
}

export function readNotifications({ pool }) {
  return async (request, response) => {
    validateRead(request);
    const { rows: items } = await pool.query(
      `SELECT n.id, n.application_id AS "applicationId", a.position_id AS "positionId", n.kind,
              n.result, ${formatTime('n.created_at')} AS "createdAt"
       FROM notifications n
       JOIN campaigns c ON c.id = n.campaign_id AND c.results_published_at IS NOT NULL
       JOIN applications a ON a.campaign_id = n.campaign_id AND a.id = n.application_id
       WHERE n.owner_id = $1 ORDER BY n.created_at DESC, n.id COLLATE "C"`,
      [request.user.id],
    );
    response.set('Cache-Control', 'no-store').json({ items, total: items.length });
  };
}
