import { compareInstants } from '../campaign/validation.js';
import { ApiError } from '../middleware/errors.js';
import { describeIssue } from './describe.js';
import { Fields } from './input.js';
import { checkRevision, readScheduleView, requireCurrentRevision, requireUnlocked } from './schedule.js';
import { readSavedSchedule, readSetup } from './store.js';
import { slotGrid } from './time.js';

// All four gates are tested together, so one refusal lists every reason.
async function readBlockers(client, campaignId, rows) {
  const fields = Object.create(null);

  const {
    rows: [intake],
  } = await client.query(
    `SELECT snapshot.closes_at AS "closesAt",
            to_char(campaign.server_time AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') AS "serverTime"
     FROM campaigns campaign
     JOIN campaign_snapshots snapshot ON snapshot.campaign_id = campaign.id AND snapshot.kind = 'published'
     WHERE campaign.id = $1`,
    [campaignId],
  );
  if (!intake || compareInstants(intake.serverTime, intake.closesAt) < 0) {
    fields.deadline = 'Applications are still open.';
  }

  const { rows: unreviewed } = await client.query(
    `SELECT id FROM applications WHERE campaign_id = $1 AND status = 'Submitted' ORDER BY id COLLATE "C"`,
    [campaignId],
  );
  for (const { id } of unreviewed) {
    fields['applications.' + id + '.status'] = id + ' still needs screening.';
  }

  // Unassigned, ineligible and overlapping rows all carry their reasons.
  for (const row of rows) {
    if (row.issues.length) {
      fields['assignments.' + row.applicationId] = row.issues.map(describeIssue).join(' ');
    }
  }
  return fields;
}

// One interview per shortlisted application, taken from the saved and rechecked rows.
async function writeInterviews(client, campaignId, rows) {
  const slots = new Map(slotGrid(await readSetup(client, campaignId)).map((slot) => [slot.id, slot]));
  for (const { applicationId, slotId, interviewerId, roomId } of rows) {
    const { date, start, end } = slots.get(slotId);
    await client.query(
      `INSERT INTO interviews
         (campaign_id, id, application_id, interviewer_id, room_id, interview_date, start_time, end_time)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [campaignId, 'IV-' + applicationId, applicationId, interviewerId, roomId, date, start, end],
    );
  }
}

// state is the locked campaign row, so the clock, statuses and settings cannot change meanwhile.
export async function confirmSchedule(client, state, body) {
  requireUnlocked(state);
  const fields = new Fields();
  fields.object(body, ['revision']);
  checkRevision(fields, body.revision);
  fields.finish();

  const saved = await readSavedSchedule(client, state.id);
  requireCurrentRevision(body.revision, saved?.revision ?? 0);
  if (!saved) throw new ApiError(409, 'DRAFT_REQUIRED', 'Save a draft before confirmation.');

  const { rows } = await readScheduleView(client, state);
  const blockers = await readBlockers(client, state.id, rows);
  if (Object.keys(blockers).length) {
    throw new ApiError(409, 'CONFIRMATION_BLOCKED', 'The schedule cannot be confirmed.', blockers);
  }

  await writeInterviews(client, state.id, rows);
  await client.query('UPDATE schedules SET revision = revision + 1 WHERE campaign_id = $1', [state.id]);
  // New interviews change the board that final results are published from.
  await client.query(
    `UPDATE campaigns SET schedule_locked = true, can_begin = false,
       results_revision = results_revision + $2
     WHERE id = $1`,
    [state.id, rows.length ? 1 : 0],
  );
  return readScheduleView(client, { ...state, schedule_locked: true });
}
