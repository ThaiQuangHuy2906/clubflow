import { ApiError, validationError } from '../middleware/errors.js';

const sortColumns = new Map([
  ['id', 'id COLLATE "C"'],
  ['submittedAt', 'submitted_at'],
  ['studentName', 'student_name COLLATE "C"'],
  ['positionName', 'position_name COLLATE "C"'],
]);
const executiveFields = new Set(['q', 'status', 'positionId', 'sort', 'order', 'page', 'pageSize']);
const exportFields = new Set(['q', 'status', 'positionId', 'sort', 'order']);
const screeningStatuses = new Set(['Submitted', 'Shortlisted', 'Rejected']);

const rowColumns = `
  a.id, a.campaign_id, a.applicant_id, a.position_id, coalesce(p.name, a.position_id) AS position_name,
  a.status, a.student_name, a.student_number, a.submitted_at,
  rtrim(rtrim(to_char(a.submitted_at AT TIME ZONE INTERVAL '7 hours',
                      'YYYY-MM-DD"T"HH24:MI:SS.US'), '0'), '.') || '+07:00' AS submitted,
  s.status AS published_status, s.applicant_reason AS published_reason,
  CASE WHEN c.results_published_at IS NOT NULL THEN d.decision END AS result,
  CASE WHEN c.schedule_locked AND i.id IS NOT NULL THEN jsonb_build_object(
    'id', i.id, 'date', to_char(i.interview_date, 'YYYY-MM-DD'),
    'start', to_char(i.start_time, 'HH24:MI'), 'end', to_char(i.end_time, 'HH24:MI'),
    'roomId', r.id, 'roomName', r.name
  ) END AS interview`;

const rowJoins = `
  FROM applications a
  JOIN campaigns c ON c.id = a.campaign_id
  LEFT JOIN snapshot_positions p
    ON p.campaign_id = a.campaign_id AND p.kind = 'published' AND p.position_id = a.position_id
  LEFT JOIN screening_publications s ON s.campaign_id = a.campaign_id AND s.application_id = a.id
  LEFT JOIN interviews i ON i.campaign_id = a.campaign_id AND i.application_id = a.id
  LEFT JOIN rooms r ON r.id = i.room_id
  LEFT JOIN decisions d ON d.campaign_id = a.campaign_id AND d.application_id = a.id`;

function readErrors(request, allowed = new Set()) {
  const fields = Object.create(null);
  for (const key of Object.keys(request.query)) {
    if (!allowed.has(key)) fields[key] = 'Unexpected query parameter.';
  }
  if (Number(request.get('Content-Length')) > 0 || request.get('Transfer-Encoding')) {
    fields.body = 'This request does not accept a body.';
  }
  return fields;
}

function readPage(value, limit) {
  const number = Number(value);
  return typeof value === 'string' &&
    /^\d+$/.test(value) &&
    Number.isSafeInteger(number) &&
    number > 0 &&
    number <= limit
    ? number
    : null;
}

function readFilters(request, csv = false) {
  const fields = readErrors(request, csv ? exportFields : executiveFields);
  const { q = '', status = null, positionId = null, sort = 'id', order = 'asc' } = request.query;
  const term = typeof q === 'string' ? q.replace(/^[\s\u0085]+|[\s\u0085]+$/gu, '') : q;
  const page = readPage(request.query.page ?? '1', Number.MAX_SAFE_INTEGER);
  const pageSize = readPage(request.query.pageSize ?? '20', 100);
  if (typeof term !== 'string' || [...term].length > 120 || term.includes('\0')) {
    fields.q = 'Enter up to 120 characters.';
  }
  if (status !== null && !screeningStatuses.has(status)) fields.status = 'Choose a screening status.';
  if (positionId !== null && (typeof positionId !== 'string' || !positionId || positionId.includes('\0'))) {
    fields.positionId = 'Choose a current position.';
  }
  if (!sortColumns.has(sort)) fields.sort = 'Choose a supported sort field.';
  if (order !== 'asc' && order !== 'desc') fields.order = 'Choose asc or desc.';
  if (!csv && page === null) fields.page = 'Enter a positive page number.';
  if (!csv && pageSize === null) fields.pageSize = 'Enter a page size from 1 to 100.';
  if (Object.keys(fields).length) throw validationError(fields);
  return { term, status, positionId, sort, order, page, pageSize };
}

const filteredRows = `WITH all_rows AS (
  SELECT ${rowColumns} ${rowJoins}
), filtered AS (
  SELECT * FROM all_rows
  WHERE ($2::text IS NULL OR status = $2) AND ($3::text IS NULL OR position_id = $3)
    AND ($1 = '' OR strpos(lower(id), lower($1)) > 0
      OR strpos(lower(student_name), lower($1)) > 0
      OR strpos(lower(student_number), lower($1)) > 0
      OR strpos(lower(position_name), lower($1)) > 0)
)`;

const validPosition = `$3::text IS NULL OR EXISTS (
  SELECT 1 FROM snapshot_positions WHERE kind = 'published' AND position_id = $3
)`;

function orderBy(sort, order) {
  return `${sortColumns.get(sort)} ${order === 'desc' ? 'DESC' : 'ASC'}, id COLLATE "C" ASC`;
}

function checkPosition(data) {
  if (!data.valid_position) throw validationError({ positionId: 'Choose a current position.' });
}

function applicationRow(row, executive) {
  const common = {
    id: row.id,
    campaignId: row.campaign_id,
    positionId: row.position_id,
    positionName: row.position_name,
    submittedAt: row.submitted,
    status: executive ? row.status : (row.published_status ?? 'Submitted'),
    interview: row.interview,
    result: row.result,
  };
  if (!executive) return { ...common, applicantReason: row.published_reason };
  return {
    ...common,
    applicantId: row.applicant_id,
    studentName: row.student_name,
    studentNumber: row.student_number,
  };
}

async function executiveList(pool, request) {
  const { term, status, positionId, sort, order, page, pageSize } = readFilters(request);
  // Only fixed server-owned SQL fragments enter the ordering expression.
  const {
    rows: [data],
  } = await pool.query(
    `${filteredRows}, paged AS (
       SELECT filtered.*, row_number() OVER (ORDER BY ${orderBy(sort, order)}) AS ordinal
       FROM filtered ORDER BY ordinal LIMIT $5::int OFFSET (($4::bigint - 1) * $5::int)
     )
     SELECT
       ${validPosition} AS valid_position,
       (SELECT schedule_locked FROM campaigns) AS locked,
       (SELECT count(*)::int FROM filtered) AS total,
       (SELECT jsonb_build_object(
         'applications', count(*), 'applicants', count(DISTINCT applicant_id),
         'submitted', count(*) FILTER (WHERE status = 'Submitted'),
         'shortlisted', count(*) FILTER (WHERE status = 'Shortlisted'),
         'rejected', count(*) FILTER (WHERE status = 'Rejected')
       ) FROM all_rows) AS statistics,
       (SELECT coalesce(jsonb_agg(paged ORDER BY ordinal), '[]'::jsonb) FROM paged) AS items`,
    [term, status, positionId, page, pageSize],
  );
  checkPosition(data);
  const { total, statistics, locked } = data;
  return {
    items: data.items.map((row) => applicationRow(row, true)),
    total,
    page,
    pageSize,
    statistics,
    locked,
  };
}

export function readApplications({ pool }) {
  return async (request, response) => {
    if (request.user.role === 'Executive') {
      return response.set('Cache-Control', 'no-store').json(await executiveList(pool, request));
    }
    const fields = readErrors(request);
    if (Object.keys(fields).length) throw validationError(fields);
    const { rows } = await pool.query(
      `SELECT ${rowColumns} ${rowJoins} WHERE a.applicant_id = $1 ORDER BY a.id COLLATE "C"`,
      [request.user.id],
    );
    const items = rows.map((row) => applicationRow(row, false));
    response.set('Cache-Control', 'no-store').json({ items, total: items.length });
  };
}

export async function applicationDetail(database, id, user) {
  if (id.includes('\0')) throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
  const executive = user.role === 'Executive';
  const {
    rows: [row],
  } = await database.query(
    `SELECT ${rowColumns}, a.faculty, a.email, a.phone, a.motivation, a.cv_file_name,
              CASE WHEN $2 THEN a.applicant_reason END AS applicant_reason,
              CASE WHEN $2 THEN a.private_note END AS private_note,
              a.screening_revision, c.schedule_locked,
              ARRAY(SELECT w.window_id FROM application_windows w
                    WHERE w.campaign_id = a.campaign_id AND w.application_id = a.id
                    ORDER BY w.sort_order) AS window_ids
       ${rowJoins} WHERE a.id = $1`,
    [id, executive],
  );
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
  if (!executive && row.applicant_id !== user.id) {
    throw new ApiError(403, 'FORBIDDEN', 'Access denied.');
  }
  const detail = {
    ...applicationRow(row, executive),
    studentName: row.student_name,
    studentNumber: row.student_number,
    faculty: row.faculty,
    email: row.email,
    phone: row.phone,
    motivation: row.motivation,
    availabilityWindowIds: row.window_ids,
    cvFileName: row.cv_file_name,
  };
  if (executive) {
    const publishedScreening = row.published_status
      ? { status: row.published_status, applicantReason: row.published_reason }
      : null;
    Object.assign(detail, {
      revision: row.screening_revision,
      applicantReason: row.applicant_reason,
      privateNote: row.private_note,
      locked: row.schedule_locked,
      publishedScreening,
    });
  }
  return detail;
}

export function readApplication({ pool }) {
  return async (request, response) => {
    const detail = await applicationDetail(pool, request.params.id, request.user);
    const fields = readErrors(request);
    if (Object.keys(fields).length) throw validationError(fields);
    response.set('Cache-Control', 'no-store').json(detail);
  };
}

function csvCell(value) {
  const text = /^[\s]*[=+\-@]|^[\t\r]/u.test(value) ? "'" + value : value;
  return /[",\r\n]/u.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export function exportApplications({ pool }) {
  return async (request, response) => {
    const { term, status, positionId, sort, order } = readFilters(request, true);
    const {
      rows: [data],
    } = await pool.query(
      `${filteredRows}
       SELECT ${validPosition} AS valid_position,
              (SELECT coalesce(jsonb_agg(jsonb_build_array(id, applicant_id, student_name, student_number,
                        position_id, position_name, submitted, status) ORDER BY ${orderBy(sort, order)}),
                        '[]'::jsonb) FROM filtered) AS items`,
      [term, status, positionId],
    );
    checkPosition(data);
    const header =
      'applicationId,applicantId,studentName,studentNumber,positionId,positionName,submittedAt,status';
    const lines = [header, ...data.items.map((cells) => cells.map(csvCell).join(','))];
    response
      .set({
        'Cache-Control': 'no-store',
        'Content-Disposition': 'attachment; filename="applications.csv"',
        'Content-Type': 'text/csv; charset=utf-8',
      })
      .send(lines.join('\r\n') + '\r\n');
  };
}
