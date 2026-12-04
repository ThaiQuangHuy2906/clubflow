import { ApiError } from '../middleware/errors.js';
import { Fields } from './input.js';

// The demo clock is stored as an instant and shown in UTC+07:00.
const instant = (column) =>
  `rtrim(rtrim(to_char(${column} AT TIME ZONE INTERVAL '7 hours',
     'YYYY-MM-DD"T"HH24:MI:SS.US'), '0'), '.') || '+07:00'`;

// The interviewer projection. It never selects screening notes, CV keys or decisions.
const interviewRows = `
  SELECT interview.id, interview.application_id AS "applicationId",
         application.student_name AS "applicantName", application.position_id AS "positionId",
         COALESCE(published.name, draft.name, application.position_id) AS "positionName",
         to_char(interview.interview_date, 'YYYY-MM-DD') AS date,
         to_char(interview.start_time, 'HH24:MI') AS start,
         to_char(interview.end_time, 'HH24:MI') AS "end",
         interview.room_id AS "roomId", room.name AS "roomName",
         interview.interviewer_id AS "interviewerId",
         campaign.server_time >=
           ((interview.interview_date + interview.end_time) AT TIME ZONE INTERVAL '7 hours') AS ended,
         handling.case_status AS "caseStatus",
         campaign.results_published_at IS NOT NULL AS published,
         CASE WHEN assessment.interview_id IS NOT NULL THEN jsonb_build_object(
           'feedback', assessment.feedback, 'submittedAt', ${instant('assessment.submitted_at')}
         ) END AS assessment
  FROM interviews interview
  JOIN campaigns campaign ON campaign.id = interview.campaign_id
  JOIN applications application ON application.campaign_id = interview.campaign_id
    AND application.id = interview.application_id
  JOIN rooms room ON room.id = interview.room_id
  LEFT JOIN snapshot_positions published ON published.campaign_id = interview.campaign_id
    AND published.kind = 'published' AND published.position_id = application.position_id
  LEFT JOIN snapshot_positions draft ON draft.campaign_id = interview.campaign_id
    AND draft.kind = 'draft' AND draft.position_id = application.position_id
  LEFT JOIN assessments assessment ON assessment.campaign_id = interview.campaign_id
    AND assessment.interview_id = interview.id
  LEFT JOIN decisions handling ON handling.campaign_id = interview.campaign_id
    AND handling.application_id = interview.application_id
  WHERE interview.campaign_id = $1`;

const canAssess = ({ ended, assessment, caseStatus, published }) =>
  ended && !assessment && caseStatus !== 'Absent' && !published;

function project(row) {
  const { ended, caseStatus, published, assessment, ...interview } = row;
  return { ...interview, canAssess: canAssess({ ended, caseStatus, published, assessment }), assessment };
}

export async function readInterviewList(client, state, interviewerId) {
  const { rows } = await client.query(
    interviewRows +
      ` AND interview.interviewer_id = $2
        ORDER BY interview.interview_date, interview.start_time, interview.id COLLATE "C"`,
    [state.id, interviewerId],
  );
  const {
    rows: [clock],
  } = await client.query(`SELECT ${instant('server_time')} AS "serverTime" FROM campaigns WHERE id = $1`, [
    state.id,
  ]);
  const items = rows.map(project);
  return { items, total: items.length, confirmed: state.schedule_locked, serverTime: clock.serverTime };
}

// 404 for an interview that does not exist, 403 for one assigned to somebody else.
async function readAssigned(client, campaignId, interviewId, interviewerId) {
  const missing = new ApiError(404, 'NOT_FOUND', 'Interview not found.');
  // PostgreSQL text cannot hold a null character, so such an ID cannot exist.
  if (interviewId.includes('\0')) throw missing;
  const {
    rows: [row],
  } = await client.query(interviewRows + ' AND interview.id = $2', [campaignId, interviewId]);
  if (!row) throw missing;
  if (row.interviewerId !== interviewerId) throw new ApiError(403, 'FORBIDDEN', 'Access denied.');
  return row;
}

export async function readInterview(client, state, interviewId, interviewerId) {
  return project(await readAssigned(client, state.id, interviewId, interviewerId));
}

function readFeedback(body) {
  const fields = new Fields();
  fields.object(body, ['feedback']);
  const { feedback } = body;
  const text = typeof feedback === 'string' ? feedback.replace(/^[\s\u0085]+|[\s\u0085]+$/g, '') : '';
  fields.check(
    text && [...text].length <= 2000 && text.isWellFormed() && !text.includes('\0'),
    'feedback',
    'Enter 1 to 2000 characters.',
  );
  fields.finish();
  return text;
}

// state is the locked campaign row, so concurrent submissions, absence and release are serialized.
export async function submitAssessment(client, state, interviewId, interviewerId, body) {
  const row = await readAssigned(client, state.id, interviewId, interviewerId);
  const feedback = readFeedback(body);
  if (!row.ended) throw new ApiError(409, 'INTERVIEW_NOT_ENDED', 'The interview has not ended.');
  if (row.assessment) throw new ApiError(409, 'ALREADY_ASSESSED', 'An assessment already exists.');
  if (row.published) {
    throw new ApiError(409, 'RESULTS_PUBLISHED', 'Final results have been published.');
  }
  if (row.caseStatus === 'Absent') {
    throw new ApiError(409, 'CASE_ABSENT', 'The applicant was recorded absent.');
  }

  await client.query(
    `INSERT INTO assessments (campaign_id, interview_id, feedback, submitted_at)
     SELECT id, $2, $3, server_time FROM campaigns WHERE id = $1`,
    [state.id, interviewId, feedback],
  );
  await client.query(
    `INSERT INTO decisions (campaign_id, application_id, case_status) VALUES ($1, $2, 'Attended')
     ON CONFLICT (campaign_id, application_id) DO UPDATE SET case_status = 'Attended'`,
    [state.id, row.applicationId],
  );
  await client.query(
    'UPDATE campaigns SET results_revision = results_revision + 1, can_begin = false WHERE id = $1',
    [state.id],
  );
  return readInterview(client, state, interviewId, interviewerId);
}
