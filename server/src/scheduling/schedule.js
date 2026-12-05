import { ApiError } from '../middleware/errors.js';
import { describeIssue } from './describe.js';
import { countRows, evaluateRows, generateAssignments, schedulingContext } from './evaluate.js';
import { Fields } from './input.js';
import { readSavedSchedule, readSetup, readShortlist, writeSchedule } from './store.js';
import { contains, isDate, isTime, slotGrid } from './time.js';

const choiceKeys = ['slotId', 'interviewerId', 'roomId'];
const resourceId = /^[\w-]{1,64}$/;

export function checkRevision(fields, revision) {
  fields.check(Number.isSafeInteger(revision) && revision >= 0, 'revision', 'Enter a nonnegative integer.');
}

export function requireCurrentRevision(revision, current) {
  if (revision !== current) {
    throw new ApiError(409, 'STALE_REVISION', 'Reload the current saved schedule.');
  }
}

export function requireUnlocked(state) {
  if (state.schedule_locked) {
    throw new ApiError(409, 'LOCKED', 'The confirmed campaign is read-only.');
  }
}

// Evaluate one set of choices against the current shortlist and setup.
function buildView({ label, revision, window, setup, shortlist, assignments }) {
  const context = schedulingContext(setup, shortlist, window);
  const rows = evaluateRows(shortlist, context, assignments, { explain: label !== 'None' });
  if (label === 'Confirmed') {
    for (const row of rows) Object.assign(row, { status: 'Confirmed', issues: [] });
  }
  return { state: label, revision, window, rows, counts: countRows(rows) };
}

// The saved view, rechecked on every read.
export async function readScheduleView(client, state) {
  const setup = await readSetup(client, state.id);
  const shortlist = await readShortlist(client, state.id);
  const saved = await readSavedSchedule(client, state.id);
  let label = saved ? 'Draft' : 'None';
  if (state.schedule_locked) label = 'Confirmed';
  const configured = setup && { date: setup.date, start: setup.start, end: setup.end };
  return buildView({
    label,
    revision: saved?.revision ?? 0,
    window: saved?.window ?? configured,
    setup,
    shortlist,
    assignments: saved?.assignments ?? [],
  });
}

function checkWindow(fields, window, setup) {
  if (!fields.object(window, ['date', 'start', 'end'], 'window')) return;
  const { date, start, end } = window;
  const startValid = isTime(start);
  const endValid = isTime(end);
  fields.check(isDate(date), 'window.date', 'Enter a valid calendar date.');
  fields.check(startValid, 'window.start', 'Enter a start time.');
  fields.check(endValid && (!startValid || end > start), 'window.end', 'Enter an end time after start.');
  if (!setup) return;
  fields.check(date === setup.date, 'window.date', 'Use the configured interview date.');
  fields.check(startValid && start >= setup.start, 'window.start', 'Choose a start inside setup.');
  fields.check(endValid && end <= setup.end, 'window.end', 'Choose an end inside setup.');
  if (startValid && endValid) {
    fields.check(
      slotGrid(setup).some((slot) => contains(window, slot)),
      'window.end',
      'Include at least one whole interview slot.',
    );
  }
}

// Exactly one row per shortlisted application, each with all three choices or none.
function checkAssignments(fields, assignments, shortlist) {
  if (!fields.check(Array.isArray(assignments), 'assignments', 'Supply the whole shortlisted set.')) return;
  const required = new Set(shortlist.map(({ id }) => id));
  const seen = new Set();
  assignments.forEach((row, index) => {
    const id = row?.applicationId;
    const named = typeof id === 'string' && resourceId.test(id) && !seen.has(id);
    const path = 'assignments.' + (named ? id : index);
    if (!fields.object(row, ['applicationId', ...choiceKeys], path)) return;
    fields.check(
      named && (required.size === 0 || required.has(id)),
      path,
      'Choose each shortlisted ID exactly once.',
    );
    seen.add(id);
    if (choiceKeys.every((key) => row[key] === null)) return;
    for (const key of choiceKeys) {
      fields.check(
        typeof row[key] === 'string' && resourceId.test(row[key]),
        path + '.' + key,
        'Supply a resource ID or clear all three choices.',
      );
    }
  });
  for (const id of required) {
    fields.check(seen.has(id), 'assignments.' + id, 'Include this shortlisted application.');
  }
}

// POST /schedule/draft previews and PUT /schedule saves. Both check the same current state.
export async function changeSchedule(client, state, body, { save }) {
  requireUnlocked(state);
  const setup = await readSetup(client, state.id);
  const shortlist = setup ? await readShortlist(client, state.id) : [];

  const generating = !save && body.action === 'generate';
  const fields = new Fields();
  fields.object(body, [
    'revision',
    'window',
    ...(save ? [] : ['action']),
    ...(generating ? [] : ['assignments']),
  ]);
  if (!save) {
    fields.check(['generate', 'preview'].includes(body.action), 'action', 'Choose generate or preview.');
  }
  checkRevision(fields, body.revision);
  checkWindow(fields, body.window, setup);
  if (!generating) checkAssignments(fields, body.assignments, shortlist);
  fields.finish();

  if (!setup) throw new ApiError(409, 'SETUP_REQUIRED', 'Save interview setup first.');
  if (!shortlist.length) throw new ApiError(409, 'NO_SHORTLIST', 'Shortlist an application first.');
  const saved = await readSavedSchedule(client, state.id);
  const current = saved?.revision ?? 0;
  requireCurrentRevision(body.revision, current);

  const { window } = body;
  const assignments = generating
    ? generateAssignments(shortlist, schedulingContext(setup, shortlist, window))
    : body.assignments;
  const revision = save ? current + 1 : current;
  if (save) {
    await writeSchedule(client, state.id, { revision, window, assignments });
    await client.query('UPDATE campaigns SET can_begin = false WHERE id = $1', [state.id]);
  }
  return buildView({ label: save ? 'Draft' : 'Preview', revision, window, setup, shortlist, assignments });
}

// Quote CSV values and neutralize text a spreadsheet would run as a formula.
function csvValue(value) {
  let text = String(value ?? '');
  if (/^\s*[=+\-@]|^[\t\r]/.test(text)) text = "'" + text;
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export async function readScheduleCsv(client, state) {
  const view = await readScheduleView(client, state);
  const slots = new Map(slotGrid(await readSetup(client, state.id)).map((slot) => [slot.id, slot]));
  const columns = [
    'applicationId',
    'applicantName',
    'positionName',
    'date',
    'start',
    'end',
    'interviewerId',
    'roomId',
    'status',
    'reasons',
  ];
  const records = view.rows.map((row) => {
    const slot = slots.get(row.slotId);
    const record = {
      ...row,
      date: slot?.date,
      start: slot?.start,
      end: slot?.end,
      reasons: row.issues.map(describeIssue).join(' | '),
    };
    return columns.map((column) => record[column]);
  });
  return [columns, ...records].map((record) => record.map(csvValue).join(',') + '\r\n').join('');
}
