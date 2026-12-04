import assert from 'node:assert/strict';
import test from 'node:test';
import { campaignId, createSchedulingFixture, readSchedulingState, seedSettings, slot } from './helpers.js';

const path = '/api/campaign/setup';
const code = (reply) => [reply.status, reply.body.error?.code ?? null];
const fieldNames = (reply) => Object.keys(reply.body.error?.fields ?? {}).sort();

test('R5 setup read returns the frozen windows, the slot grid and the staff catalogue to the Executive only', async (t) => {
  const { request } = await createSchedulingFixture(t);

  const reply = await request('exec', 'GET', path);
  assert.deepEqual(code(reply), [200, null]);
  assert.deepEqual(reply.body.settings, seedSettings());
  assert.deepEqual(reply.body.catalog, {
    positions: [
      { id: 'content', name: 'Content' },
      { id: 'comms', name: 'Communications' },
      { id: 'events', name: 'Events' },
    ],
    rooms: [
      { id: 'R-A', name: 'Room A' },
      { id: 'R-B', name: 'Room B' },
      { id: 'R-C', name: 'Room C' },
    ],
    interviewers: [
      { id: 'I01', name: 'Content Interviewer' },
      { id: 'I02', name: 'Communications Interviewer' },
    ],
  });
  assert.equal(reply.body.slots.length, 9);
  assert.deepEqual(reply.body.slots[0], {
    id: slot('09:00', '09:20'),
    date: '2026-11-24',
    start: '09:00',
    end: '09:20',
  });
  assert.deepEqual(
    reply.body.availabilityWindows.map(({ id }) => id),
    ['W-2026-11-24_0900_0920', 'W-2026-11-24_0920_0940', 'W-2026-11-24_0940_1000', 'W-2026-11-24_1000_1200'],
  );
  assert.deepEqual([reply.body.availabilityLocked, reply.body.locked], [true, false]);

  for (const alias of ['studentA', 'int-content']) {
    assert.deepEqual(code(await request(alias, 'GET', path)), [403, 'FORBIDDEN']);
  }
  assert.deepEqual(code(await request(null, 'GET', path)), [401, 'UNAUTHENTICATED']);
  assert.deepEqual(code(await request('exec', 'GET', path + '?extra=1')), [400, 'VALIDATION']);
});

test('R5 setup keeps the offered windows after the first application and accepts a new duration', async (t) => {
  const { request, pool } = await createSchedulingFixture(t);

  // Positive control: a permitted change under the freeze is saved.
  const thirty = { ...seedSettings(), durationMinutes: 30 };
  thirty.availabilityWindows.reverse();
  const saved = await request('exec', 'PUT', path, thirty);
  assert.deepEqual(code(saved), [200, null]);
  assert.equal(saved.body.settings.durationMinutes, 30);
  assert.deepEqual(saved.body.settings.availabilityWindows, seedSettings().availabilityWindows);
  assert.equal(saved.body.slots.length, 6);
  assert.deepEqual((await request('exec', 'GET', path)).body, saved.body);

  const before = await readSchedulingState(pool);
  const moved = seedSettings();
  moved.availabilityWindows[0] = { start: '09:05', end: '09:20' };
  const removed = seedSettings();
  removed.availabilityWindows.splice(2);
  const refusals = [];
  for (const form of [moved, removed, { ...seedSettings(), start: '09:20' }]) {
    const reply = await request('exec', 'PUT', path, form);
    refusals.push([...code(reply), fieldNames(reply)]);
  }
  assert.deepEqual(refusals, [
    [409, 'AVAILABILITY_LOCKED', ['availabilityWindows']],
    [409, 'AVAILABILITY_LOCKED', ['availabilityWindows']],
    [409, 'AVAILABILITY_LOCKED', ['start']],
  ]);
  assert.deepEqual(await readSchedulingState(pool), before);
});

test('R5 setup validates every field and saves a full replacement before the first application', async (t) => {
  const { request, pool } = await createSchedulingFixture(t);
  // Precondition: no application has been accepted, so the windows are still editable.
  await pool.query('DELETE FROM applications WHERE campaign_id = $1', [campaignId]);
  await pool.query('UPDATE campaigns SET availability_locked = false WHERE id = $1', [campaignId]);

  const replacement = {
    date: '2026-11-25',
    start: '13:00',
    end: '15:00',
    durationMinutes: 15,
    roomIds: ['R-B'],
    interviewers: [{ id: 'I02', positionIds: ['events'], availability: [] }],
    availabilityWindows: [
      { start: '14:00', end: '14:30' },
      { start: '13:00', end: '13:30' },
      { start: '13:30', end: '14:00' },
    ],
  };
  const saved = await request('exec', 'PUT', path, replacement);
  assert.deepEqual(code(saved), [200, null]);
  assert.deepEqual(saved.body.settings, {
    ...replacement,
    availabilityWindows: [
      { start: '13:00', end: '13:30' },
      { start: '13:30', end: '14:00' },
      { start: '14:00', end: '14:30' },
    ],
  });
  assert.equal(saved.body.availabilityWindows[0].id, 'W-2026-11-25_1300_1330');
  assert.equal(saved.body.slots.length, 8);
  assert.equal(saved.body.availabilityLocked, false);

  const before = await readSchedulingState(pool);
  assert.equal(before.campaign.can_begin, false);
  const cases = [
    [{ ...replacement, durationMinutes: 25 }, 'durationMinutes'],
    [{ ...replacement, date: '2026-02-30' }, 'date'],
    [{ ...replacement, date: '2026-11-20' }, 'date'],
    [{ ...replacement, end: '13:00' }, 'end'],
    [{ ...replacement, roomIds: ['R-Z'] }, 'roomIds'],
    [{ ...replacement, roomIds: ['R-B', 'R-B'] }, 'roomIds'],
    [
      { ...replacement, availabilityWindows: replacement.availabilityWindows.slice(1) },
      'availabilityWindows',
    ],
    [
      { ...replacement, interviewers: [{ id: 'U-A', positionIds: ['events'], availability: [] }] },
      'interviewers.0.id',
    ],
    [
      { ...replacement, interviewers: [{ id: 'I01', positionIds: [], availability: [] }] },
      'interviewers.I01.positionIds',
    ],
    [
      {
        ...replacement,
        interviewers: [
          { id: 'I01', positionIds: ['events'], availability: [{ start: '14:00', end: '16:00' }] },
        ],
      },
      'interviewers.I01.availability.0.end',
    ],
    [{ ...replacement, extra: true }, 'extra'],
    ['{"date":', 'body'],
    ['[]', 'body'],
  ];
  for (const [form, field] of cases) {
    const reply = await request('exec', 'PUT', path, form);
    assert.deepEqual(code(reply), [400, 'VALIDATION'], field);
    assert.ok(fieldNames(reply).includes(field), field + ' in ' + fieldNames(reply));
  }
  assert.deepEqual(code(await request('studentA', 'PUT', path, replacement)), [403, 'FORBIDDEN']);
  assert.deepEqual(await readSchedulingState(pool), before);

  const empty = { ...replacement, roomIds: [], interviewers: [] };
  assert.deepEqual((await request('exec', 'PUT', path, empty)).body.settings.roomIds, []);
});

test('R7 setup is read-only after confirmation and needs a campaign before it can be saved', async (t) => {
  const confirmed = await createSchedulingFixture(t, { stage: 'confirmed' });
  const read = await confirmed.request('exec', 'GET', path);
  assert.deepEqual(code(read), [200, null]);
  assert.equal(read.body.locked, true);
  const before = await readSchedulingState(confirmed.pool);
  const moved = { ...seedSettings(), start: '09:20' };
  assert.deepEqual(code(await confirmed.request('exec', 'PUT', path, moved)), [409, 'LOCKED']);
  assert.deepEqual(await readSchedulingState(confirmed.pool), before);

  const creation = await createSchedulingFixture(t);
  const step = await creation.request('exec', 'POST', '/api/demo/steps', { action: 'beginCreation' });
  assert.equal(step.status, 200);
  const emptied = await creation.request('exec', 'GET', path);
  assert.deepEqual(code(emptied), [200, null]);
  assert.deepEqual(
    [emptied.body.settings, emptied.body.slots, emptied.body.availabilityWindows],
    [null, [], []],
  );
  assert.deepEqual([emptied.body.availabilityLocked, emptied.body.locked], [false, false]);
  assert.deepEqual(emptied.body.catalog.positions, []);
  assert.equal(emptied.body.catalog.rooms.length, 3);
  assert.deepEqual(code(await creation.request('exec', 'PUT', path, seedSettings())), [
    409,
    'CAMPAIGN_REQUIRED',
  ]);
});
