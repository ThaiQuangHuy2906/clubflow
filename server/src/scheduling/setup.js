import { compareInstants } from '../campaign/validation.js';
import { ApiError } from '../middleware/errors.js';
import { Fields, isObject } from './input.js';
import { readSetup } from './store.js';
import { compareIntervals, contains, intervalId, slotGrid, toMinutes } from './time.js';

const isTime = (value) => typeof value === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
const isDate = (value) =>
  typeof value === 'string' &&
  /^[1-9]\d{3}-\d{2}-\d{2}$/.test(value) &&
  new Date(value + 'T00:00:00Z').toJSON()?.slice(0, 10) === value;

// The campaign the setup belongs to: the published version, or the draft before publication.
async function readCurrentCampaign(client, campaignId) {
  const {
    rows: [campaign],
  } = await client.query(
    `SELECT kind, closes_at AS "closesAt" FROM campaign_snapshots
     WHERE campaign_id = $1 ORDER BY (kind = 'published') DESC LIMIT 1`,
    [campaignId],
  );
  return campaign ?? null;
}

async function readCatalog(client, campaignId, campaign) {
  const { rows: positions } = campaign
    ? await client.query(
        `SELECT position.position_id AS id, position.name
         FROM snapshot_positions position
         JOIN departments department ON department.campaign_id = position.campaign_id
           AND department.kind = position.kind AND department.id = position.department_id
         WHERE position.campaign_id = $1 AND position.kind = $2
         ORDER BY department.sort_order, position.sort_order`,
        [campaignId, campaign.kind],
      )
    : { rows: [] };
  const { rows: rooms } = await client.query('SELECT id, name FROM rooms ORDER BY id COLLATE "C"');
  const { rows: interviewers } = await client.query(
    `SELECT id, name FROM accounts WHERE role = 'Interviewer' ORDER BY id COLLATE "C"`,
  );
  return { positions, rooms, interviewers };
}

export async function readSetupView(client, state) {
  const setup = await readSetup(client, state.id);
  const campaign = await readCurrentCampaign(client, state.id);
  return {
    settings: setup && {
      date: setup.date,
      start: setup.start,
      end: setup.end,
      durationMinutes: setup.durationMinutes,
      roomIds: setup.roomIds,
      interviewers: setup.interviewers,
      availabilityWindows: setup.availabilityWindows.map(({ start, end }) => ({ start, end })),
    },
    catalog: await readCatalog(client, state.id, campaign),
    slots: slotGrid(setup),
    locked: state.schedule_locked,
    availabilityWindows: (setup?.availabilityWindows ?? []).map(({ id, start, end }) => ({
      id,
      date: setup.date,
      start,
      end,
    })),
    availabilityLocked: state.availability_locked,
  };
}

// Compare only well-formed values: a malformed one is reported by validation instead.
function checkFrozenAvailability(body, frozen) {
  const fields = Object.create(null);
  for (const key of ['date', 'start', 'end']) {
    const wellFormed = key === 'date' ? isDate(body[key]) : isTime(body[key]);
    if (wellFormed && body[key] !== frozen[key]) {
      fields[key] = 'Keep the bounds offered at first submission.';
    }
  }
  const windows = body.availabilityWindows;
  if (Array.isArray(windows) && windows.every((window) => isTime(window?.start) && isTime(window?.end))) {
    const offered = frozen.availabilityWindows;
    const same =
      windows.length === offered.length &&
      [...windows]
        .sort(compareIntervals)
        .every((window, i) => window.start === offered[i].start && window.end === offered[i].end);
    if (!same) fields.availabilityWindows = 'Keep the windows offered at first submission.';
  }
  if (Object.keys(fields).length) {
    throw new ApiError(409, 'AVAILABILITY_LOCKED', 'Applicant availability is already in use.', fields);
  }
}

// Non-overlapping { start, end } intervals inside the setup bounds, returned in ascending order.
function readIntervals(fields, value, path, bounds, minimum) {
  if (!fields.check(Array.isArray(value), path, 'Enter a list of intervals.')) return [];
  fields.check(value.length >= minimum, path, 'Offer at least three distinct windows.');
  const valid = [];
  value.forEach((interval, index) => {
    const row = path + '.' + index;
    if (!fields.object(interval, ['start', 'end'], row)) return;
    const { start, end } = interval;
    fields.check(isTime(start), row + '.start', 'Enter a start time.');
    fields.check(isTime(end), row + '.end', 'Enter an end time.');
    if (!isTime(start) || !isTime(end)) return;
    if (!fields.check(start < end, row + '.end', 'End after start.')) return;
    if (isTime(bounds.start) && isTime(bounds.end)) {
      fields.check(contains(bounds, interval), row + '.end', 'Use the configured window.');
    }
    valid.push({ start, end, index });
  });
  valid.sort(compareIntervals);
  let lastEnd = '';
  for (const interval of valid) {
    fields.check(
      interval.start >= lastEnd,
      path + '.' + interval.index + '.start',
      'Intervals cannot overlap.',
    );
    if (interval.end > lastEnd) lastEnd = interval.end;
  }
  return valid.map(({ start, end }) => ({ start, end }));
}

function readIds(fields, value, path, allowed, minimum) {
  if (!fields.check(Array.isArray(value), path, 'Enter a list of IDs.')) return [];
  fields.check(
    value.length >= minimum && new Set(value).size === value.length && value.every((id) => allowed.has(id)),
    path,
    'Choose distinct IDs from the catalogue.',
  );
  return value;
}

function readSetupForm(body, catalog, closesAt) {
  const fields = new Fields();
  fields.object(body, [
    'date',
    'start',
    'end',
    'durationMinutes',
    'roomIds',
    'interviewers',
    'availabilityWindows',
  ]);
  const { date, start, end, durationMinutes } = body;
  fields.check(isDate(date), 'date', 'Enter a valid calendar date.');
  fields.check(isTime(start), 'start', 'Enter a start time.');
  fields.check(isTime(end), 'end', 'Enter an end time.');
  fields.check([15, 20, 30].includes(durationMinutes), 'durationMinutes', 'Choose 15, 20 or 30 minutes.');
  if (isTime(start) && isTime(end)) {
    fields.check(
      start < end &&
        !(toMinutes(end) - toMinutes(start) < (Number.isInteger(durationMinutes) ? durationMinutes : 0)),
      'end',
      'Allow at least one full slot.',
    );
  }
  if (closesAt && isDate(date) && isTime(start)) {
    fields.check(
      compareInstants(date + 'T' + start + ':00+07:00', closesAt) > 0,
      'date',
      'Schedule interviews after applications close.',
    );
  }

  const roomIds = readIds(fields, body.roomIds, 'roomIds', new Set(catalog.rooms.map(({ id }) => id)), 0);
  const availabilityWindows = readIntervals(
    fields,
    body.availabilityWindows,
    'availabilityWindows',
    { start, end },
    3,
  );

  const positions = new Set(catalog.positions.map(({ id }) => id));
  const staff = new Set(catalog.interviewers.map(({ id }) => id));
  const seen = new Set();
  let interviewers = [];
  if (fields.check(Array.isArray(body.interviewers), 'interviewers', 'Enter a list of interviewers.')) {
    interviewers = body.interviewers.map((person, index) => {
      const known = isObject(person) && staff.has(person.id) && !seen.has(person.id);
      const row = 'interviewers.' + (known ? person.id : index);
      if (!fields.object(person, ['id', 'positionIds', 'availability'], row)) return null;
      fields.check(known, row + '.id', 'Choose a distinct interviewer.');
      seen.add(person.id);
      return {
        id: person.id,
        positionIds: readIds(fields, person.positionIds, row + '.positionIds', positions, 1),
        availability: readIntervals(fields, person.availability, row + '.availability', { start, end }, 0),
      };
    });
  }
  fields.finish();
  return { date, start, end, durationMinutes, roomIds, interviewers, availabilityWindows };
}

// Replace the whole configuration. Window rows are kept when unchanged because applications point at them.
async function writeSetup(client, campaignId, setup) {
  await client.query(
    `INSERT INTO interview_setups (campaign_id, interview_date, start_time, end_time, duration_minutes)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (campaign_id) DO UPDATE SET interview_date = EXCLUDED.interview_date,
       start_time = EXCLUDED.start_time, end_time = EXCLUDED.end_time,
       duration_minutes = EXCLUDED.duration_minutes`,
    [campaignId, setup.date, setup.start, setup.end, setup.durationMinutes],
  );

  const windows = setup.availabilityWindows.map(({ start, end }) => ({
    id: intervalId(setup.date, start, end, 'W-'),
    start,
    end,
  }));
  await client.query(
    'DELETE FROM availability_windows WHERE campaign_id = $1 AND NOT (id = ANY($2::text[]))',
    [campaignId, windows.map(({ id }) => id)],
  );
  for (const { id, start, end } of windows) {
    await client.query(
      `INSERT INTO availability_windows (campaign_id, id, start_time, end_time) VALUES ($1, $2, $3, $4)
       ON CONFLICT (campaign_id, id) DO NOTHING`,
      [campaignId, id, start, end],
    );
  }

  // Qualifications and availability cascade from the interviewer rows.
  await client.query('DELETE FROM campaign_rooms WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM campaign_interviewers WHERE campaign_id = $1', [campaignId]);
  for (const [order, roomId] of setup.roomIds.entries()) {
    await client.query('INSERT INTO campaign_rooms (campaign_id, room_id, sort_order) VALUES ($1, $2, $3)', [
      campaignId,
      roomId,
      order,
    ]);
  }
  for (const [order, person] of setup.interviewers.entries()) {
    await client.query(
      'INSERT INTO campaign_interviewers (campaign_id, interviewer_id, sort_order) VALUES ($1, $2, $3)',
      [campaignId, person.id, order],
    );
    for (const [positionOrder, positionId] of person.positionIds.entries()) {
      await client.query(
        `INSERT INTO interviewer_qualifications (campaign_id, interviewer_id, position_id, sort_order)
         VALUES ($1, $2, $3, $4)`,
        [campaignId, person.id, positionId, positionOrder],
      );
    }
    for (const { start, end } of person.availability) {
      await client.query(
        `INSERT INTO interviewer_availability (campaign_id, interviewer_id, start_time, end_time)
         VALUES ($1, $2, $3, $4)`,
        [campaignId, person.id, start, end],
      );
    }
  }
}

// state is the locked campaign row. The caller has already re-checked the Executive on this client.
export async function saveSetup(client, state, body) {
  if (state.schedule_locked) {
    throw new ApiError(409, 'LOCKED', 'The confirmed campaign is read-only.');
  }
  const campaign = await readCurrentCampaign(client, state.id);
  if (!campaign) throw new ApiError(409, 'CAMPAIGN_REQUIRED', 'Save a campaign first.');
  if (state.availability_locked) {
    checkFrozenAvailability(body, await readSetup(client, state.id));
  }
  const setup = readSetupForm(body, await readCatalog(client, state.id, campaign), campaign.closesAt);
  await writeSetup(client, state.id, setup);
  await client.query('UPDATE campaigns SET can_begin = false WHERE id = $1', [state.id]);
  return readSetupView(client, state);
}
