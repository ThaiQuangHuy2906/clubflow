// Parameterized reads of the shared tables. Every call runs on the caller's transaction client.

export async function readSetup(client, campaignId) {
  const {
    rows: [setup],
  } = await client.query(
    `SELECT to_char(interview_date, 'YYYY-MM-DD') AS date, to_char(start_time, 'HH24:MI') AS start,
            to_char(end_time, 'HH24:MI') AS "end", duration_minutes AS "durationMinutes"
     FROM interview_setups WHERE campaign_id = $1`,
    [campaignId],
  );
  if (!setup) return null;

  const { rows: rooms } = await client.query(
    'SELECT room_id FROM campaign_rooms WHERE campaign_id = $1 ORDER BY sort_order',
    [campaignId],
  );
  const { rows: interviewers } = await client.query(
    `SELECT person.interviewer_id AS id,
            COALESCE((SELECT array_agg(q.position_id ORDER BY q.sort_order)
                      FROM interviewer_qualifications q
                      WHERE q.campaign_id = person.campaign_id AND q.interviewer_id = person.interviewer_id),
                     '{}') AS "positionIds",
            COALESCE((SELECT jsonb_agg(jsonb_build_object(
                        'start', to_char(a.start_time, 'HH24:MI'), 'end', to_char(a.end_time, 'HH24:MI')
                      ) ORDER BY a.start_time)
                      FROM interviewer_availability a
                      WHERE a.campaign_id = person.campaign_id AND a.interviewer_id = person.interviewer_id),
                     '[]'::jsonb) AS availability
     FROM campaign_interviewers person WHERE person.campaign_id = $1 ORDER BY person.sort_order`,
    [campaignId],
  );
  const { rows: availabilityWindows } = await client.query(
    `SELECT id, to_char(start_time, 'HH24:MI') AS start, to_char(end_time, 'HH24:MI') AS "end"
     FROM availability_windows WHERE campaign_id = $1 ORDER BY start_time, end_time`,
    [campaignId],
  );
  return { ...setup, roomIds: rooms.map(({ room_id }) => room_id), interviewers, availabilityWindows };
}

// Shortlisted applications in generation order: submission instant, then application ID.
export async function readShortlist(client, campaignId) {
  const { rows } = await client.query(
    `SELECT application.id, application.applicant_id AS "applicantId",
            application.student_name AS "applicantName", application.position_id AS "positionId",
            COALESCE(published.name, draft.name, application.position_id) AS "positionName",
            COALESCE((SELECT jsonb_agg(jsonb_build_object(
                        'start', to_char(offered.start_time, 'HH24:MI'),
                        'end', to_char(offered.end_time, 'HH24:MI')))
                      FROM application_windows chosen
                      JOIN availability_windows offered
                        ON offered.campaign_id = chosen.campaign_id AND offered.id = chosen.window_id
                      WHERE chosen.campaign_id = application.campaign_id
                        AND chosen.application_id = application.id), '[]'::jsonb) AS windows
     FROM applications application
     LEFT JOIN snapshot_positions published ON published.campaign_id = application.campaign_id
       AND published.kind = 'published' AND published.position_id = application.position_id
     LEFT JOIN snapshot_positions draft ON draft.campaign_id = application.campaign_id
       AND draft.kind = 'draft' AND draft.position_id = application.position_id
     WHERE application.campaign_id = $1 AND application.status = 'Shortlisted'
     ORDER BY application.submitted_at, application.id COLLATE "C"`,
    [campaignId],
  );
  return rows;
}

export async function readScheduleRevision(client, campaignId) {
  const {
    rows: [schedule],
  } = await client.query('SELECT revision FROM schedules WHERE campaign_id = $1', [campaignId]);
  return schedule?.revision ?? 0;
}
