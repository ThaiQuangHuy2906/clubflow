import assert from 'node:assert/strict';
import test from 'node:test';
import { createSchedulingFixture, fullWindow, readSchedulingState, seedSettings, slot } from './helpers.js';

const generate = (request, window = fullWindow, revision = 0) =>
  request('exec', 'POST', '/api/schedule/draft', { action: 'generate', revision, window });

const choices = (reply) =>
  reply.body.rows.map(({ applicationId, slotId, interviewerId, roomId, status, issues }) => [
    applicationId,
    slotId,
    interviewerId,
    roomId,
    status,
    issues.map(({ code, resourceId, applicationIds }) => [code, resourceId, applicationIds.join()]),
  ]);

const unassigned = (applicationId, code, resourceId) => [
  applicationId,
  null,
  null,
  null,
  'Unassigned',
  [[code, resourceId, applicationId]],
];

async function arrange(t) {
  const fixture = await createSchedulingFixture(t);
  await fixture.screen({ A01: 'Shortlisted', A02: 'Shortlisted', A03: 'Shortlisted' });

  async function configure(change) {
    const settings = seedSettings();
    change(settings);
    const reply = await fixture.request('exec', 'PUT', '/api/campaign/setup', settings);
    assert.equal(reply.status, 200, JSON.stringify(reply.body));
  }

  return { ...fixture, configure };
}

test('R5 explains each unassigned application with the first applicable reason', async (t) => {
  const { request, pool, configure } = await arrange(t);

  // Only Events is covered: Content and Communications have no qualified interviewer, even with no room.
  await configure((settings) => {
    for (const person of settings.interviewers) person.positionIds = ['events'];
    settings.roomIds = [];
  });
  assert.deepEqual(choices(await generate(request)), [
    unassigned('A01', 'NO_QUALIFIED_INTERVIEWER', 'content'),
    unassigned('A02', 'NO_QUALIFIED_INTERVIEWER', 'comms'),
    unassigned('A03', 'NO_QUALIFIED_INTERVIEWER', 'content'),
  ]);

  await configure((settings) => {
    for (const person of settings.interviewers) person.availability = [{ start: '10:00', end: '12:00' }];
    settings.roomIds = [];
  });
  assert.deepEqual(choices(await generate(request)), [
    unassigned('A01', 'NO_SHARED_TIME', 'A01'),
    unassigned('A02', 'NO_SHARED_TIME', 'A02'),
    unassigned('A03', 'NO_SHARED_TIME', 'A03'),
  ]);

  await configure((settings) => {
    settings.roomIds = [];
  });
  assert.deepEqual(choices(await generate(request)), [
    unassigned('A01', 'NO_ROOM', null),
    unassigned('A02', 'NO_ROOM', null),
    unassigned('A03', 'NO_ROOM', null),
  ]);

  // One room and one slot: the earliest submission takes it.
  await configure((settings) => {
    settings.roomIds = ['R-A'];
  });
  const before = await readSchedulingState(pool);
  const narrow = await generate(request, { ...fullWindow, end: '09:20' });
  assert.deepEqual(choices(narrow), [
    unassigned('A01', 'NO_FREE_COMBINATION', 'A01'),
    unassigned('A02', 'NO_FREE_COMBINATION', 'A02'),
    ['A03', slot('09:00', '09:20'), 'I01', 'R-A', 'Proposed', []],
  ]);
  assert.deepEqual(narrow.body.counts, { total: 3, proposed: 1, unassigned: 2, conflict: 0, confirmed: 0 });
  assert.deepEqual(await readSchedulingState(pool), before);
});

test('R5 places only qualified interviewers inside both availabilities on 15 and 30 minute grids', async (t) => {
  const { request, configure } = await arrange(t);

  await configure((settings) => {
    settings.durationMinutes = 30;
  });
  assert.deepEqual(choices(await generate(request)), [
    ['A01', slot('09:00', '09:30'), 'I02', 'R-B', 'Proposed', []],
    ['A02', slot('09:30', '10:00'), 'I01', 'R-A', 'Proposed', []],
    ['A03', slot('09:00', '09:30'), 'I01', 'R-A', 'Proposed', []],
  ]);

  // I01 serves Communications only and I02 arrives at 09:30, so Content starts at 09:30.
  await configure((settings) => {
    settings.durationMinutes = 15;
    settings.interviewers[0].positionIds = ['comms'];
    settings.interviewers[1].availability = [{ start: '09:30', end: '12:00' }];
  });
  const reply = await generate(request);
  assert.deepEqual(choices(reply), [
    ['A01', slot('09:45', '10:00'), 'I02', 'R-A', 'Proposed', []],
    ['A02', slot('09:00', '09:15'), 'I01', 'R-A', 'Proposed', []],
    ['A03', slot('09:30', '09:45'), 'I02', 'R-A', 'Proposed', []],
  ]);
  assert.deepEqual(reply.body.rows[0].availableSlotIds, [
    slot('09:00', '09:15'),
    slot('09:15', '09:30'),
    slot('09:30', '09:45'),
    slot('09:45', '10:00'),
  ]);
});
