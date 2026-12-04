import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assignment,
  campaignId,
  createSchedulingFixture,
  fullWindow,
  readSchedulingState,
  seedSettings,
  slot,
} from './helpers.js';

const first = slot('09:00', '09:20');
const second = slot('09:20', '09:40');
const code = (reply) => [reply.status, reply.body.error?.code ?? null];

const preview = (request, assignments, revision = 0, window = fullWindow) =>
  request('exec', 'POST', '/api/schedule/draft', { action: 'preview', revision, window, assignments });
const save = (request, assignments, revision = 0, window = fullWindow) =>
  request('exec', 'PUT', '/api/schedule', { revision, window, assignments });

// Each row as [id, status, issues], where an issue is [code, resourceId, affected IDs].
const outcome = (reply) => {
  assert.equal(reply.status, 200, JSON.stringify(reply.body));
  return reply.body.rows.map(({ applicationId, status, issues }) => [
    applicationId,
    status,
    issues.map((item) => [item.code, item.resourceId, item.applicationIds.join()]),
  ]);
};

async function arrange(t, statuses) {
  const fixture = await createSchedulingFixture(t);
  await fixture.screen(statuses);
  return fixture;
}

const contentPair = { A01: 'Shortlisted', A02: 'Rejected', A03: 'Shortlisted' };
const studentPair = { A01: 'Shortlisted', A02: 'Shortlisted', A03: 'Rejected' };

test('R6 preview marks both rows for each shared interviewer, room or applicant and saves nothing', async (t) => {
  const { request, pool, screen } = await arrange(t, contentPair);
  const before = await readSchedulingState(pool);
  const both = (item) => [
    ['A01', 'Conflict', [item]],
    ['A03', 'Conflict', [item]],
  ];

  assert.deepEqual(
    outcome(
      await preview(request, [
        assignment('A01', first, 'I01', 'R-A'),
        assignment('A03', first, 'I01', 'R-B'),
      ]),
    ),
    both(['INTERVIEWER_OVERLAP', 'I01', 'A01,A03']),
  );
  const room = await preview(request, [
    assignment('A01', first, 'I01', 'R-A'),
    assignment('A03', first, 'I02', 'R-A'),
  ]);
  assert.deepEqual(outcome(room), both(['ROOM_OVERLAP', 'R-A', 'A01,A03']));
  assert.deepEqual([room.body.state, room.body.revision], ['Preview', 0]);
  assert.deepEqual(room.body.counts, { total: 2, proposed: 0, unassigned: 0, conflict: 2, confirmed: 0 });

  // Half-open slots: the same interviewer and room may take the adjacent slot.
  assert.deepEqual(
    outcome(
      await preview(request, [
        assignment('A01', first, 'I01', 'R-A'),
        assignment('A03', second, 'I01', 'R-A'),
      ]),
    ),
    [
      ['A01', 'Proposed', []],
      ['A03', 'Proposed', []],
    ],
  );
  assert.deepEqual(await readSchedulingState(pool), before);

  await screen(studentPair);
  assert.deepEqual(
    outcome(
      await preview(request, [
        assignment('A01', first, 'I01', 'R-A'),
        assignment('A02', first, 'I02', 'R-B'),
      ]),
    ),
    [
      ['A01', 'Conflict', [['APPLICANT_OVERLAP', 'U-A', 'A01,A02']]],
      ['A02', 'Conflict', [['APPLICANT_OVERLAP', 'U-A', 'A01,A02']]],
    ],
  );
});

test('R6 preview rechecks every choice and keeps an ineligible one with its reason', async (t) => {
  const { request } = await arrange(t, contentPair);
  const settings = seedSettings();
  settings.roomIds = ['R-A', 'R-B'];
  settings.interviewers[0].availability = [{ start: '09:00', end: '09:20' }];
  settings.interviewers[1].positionIds = ['comms'];
  assert.equal((await request('exec', 'PUT', '/api/campaign/setup', settings)).status, 200);

  const reply = await preview(request, [
    assignment('A01', slot('10:00', '10:20'), 'I02', 'R-C'),
    assignment('A03', second, 'I01', 'R-A'),
  ]);
  assert.deepEqual(outcome(reply), [
    [
      'A01',
      'Unassigned',
      [
        ['APPLICANT_UNAVAILABLE', 'U-A', 'A01'],
        ['UNQUALIFIED', 'I02', 'A01'],
        ['ROOM_UNAVAILABLE', 'R-C', 'A01'],
      ],
    ],
    ['A03', 'Unassigned', [['INTERVIEWER_UNAVAILABLE', 'I01', 'A03']]],
  ]);
  assert.deepEqual(
    [reply.body.rows[0].slotId, reply.body.rows[0].interviewerId, reply.body.rows[0].roomId],
    [slot('10:00', '10:20'), 'I02', 'R-C'],
  );

  // A slot outside the requested window is invalid, and a cleared row reports what is possible.
  const narrow = await preview(
    request,
    [assignment('A01', second, 'I01', 'R-A'), assignment('A03', null, null, null)],
    0,
    { ...fullWindow, end: '09:20' },
  );
  assert.deepEqual(outcome(narrow), [
    ['A01', 'Unassigned', [['INVALID_SLOT', second, 'A01']]],
    ['A03', 'Unassigned', [['NO_ASSIGNMENT', null, 'A03']]],
  ]);
});

test('R6 save keeps a conflicting draft, rechecks it on every read and refuses a stale revision', async (t) => {
  const { request, pool, screen } = await arrange(t, studentPair);

  const initial = await request('exec', 'GET', '/api/schedule');
  assert.deepEqual(outcome(initial), [
    ['A01', 'Unassigned', [['NO_ASSIGNMENT', null, 'A01']]],
    ['A02', 'Unassigned', [['NO_ASSIGNMENT', null, 'A02']]],
  ]);
  assert.deepEqual([initial.body.state, initial.body.revision, initial.body.window], ['None', 0, fullWindow]);

  const clashing = [assignment('A01', first, 'I01', 'R-A'), assignment('A02', first, 'I02', 'R-B')];
  const saved = await save(request, clashing);
  assert.equal(saved.status, 200, JSON.stringify(saved.body));
  assert.deepEqual([saved.body.state, saved.body.revision, saved.body.counts.conflict], ['Draft', 1, 2]);
  assert.deepEqual((await request('exec', 'GET', '/api/schedule')).body, saved.body);

  const before = await readSchedulingState(pool);
  assert.equal(before.campaign.can_begin, false);
  assert.deepEqual(code(await save(request, clashing, 0)), [409, 'STALE_REVISION']);
  assert.deepEqual(code(await preview(request, clashing, 0)), [409, 'STALE_REVISION']);
  assert.deepEqual(await readSchedulingState(pool), before);

  // Two saves of the same revision: exactly one wins.
  const repaired = [assignment('A01', first, 'I01', 'R-A'), assignment('A02', second, 'I02', 'R-A')];
  const race = await Promise.all([save(request, repaired, 1), save(request, repaired, 1)]);
  assert.deepEqual(race.map(({ status }) => status).sort(), [200, 409]);

  // A later setup change invalidates the saved choice at the same revision.
  const settings = seedSettings();
  settings.roomIds = ['R-B'];
  assert.equal((await request('exec', 'PUT', '/api/campaign/setup', settings)).status, 200);
  const stale = await request('exec', 'GET', '/api/schedule');
  assert.equal(stale.body.revision, 2);
  assert.deepEqual(outcome(stale), [
    ['A01', 'Unassigned', [['ROOM_UNAVAILABLE', 'R-A', 'A01']]],
    ['A02', 'Unassigned', [['ROOM_UNAVAILABLE', 'R-A', 'A02']]],
  ]);

  // A newly shortlisted application appears and a newly rejected one disappears.
  await screen({ A02: 'Rejected', A03: 'Shortlisted' });
  assert.deepEqual(
    outcome(await request('exec', 'GET', '/api/schedule')).map(([id]) => id),
    ['A01', 'A03'],
  );
});

test('R6 refuses malformed or out-of-state draft requests and preserves the saved draft', async (t) => {
  const { request, pool, screen } = await arrange(t, studentPair);
  const rows = [assignment('A01', first, 'I01', 'R-A'), assignment('A02', second, 'I02', 'R-B')];
  assert.equal((await save(request, rows)).status, 200);
  const before = await readSchedulingState(pool);

  const draft = { revision: 1, window: fullWindow, assignments: rows };
  const cases = [
    [{ ...draft, state: 'Confirmed' }, 'state'],
    [{ ...draft, revision: '1' }, 'revision'],
    [{ ...draft, window: { ...fullWindow, date: '2026-11-25' } }, 'window.date'],
    [{ ...draft, window: { ...fullWindow, start: '08:00' } }, 'window.start'],
    [{ ...draft, window: { ...fullWindow, end: '09:10' } }, 'window.end'],
    [{ ...draft, assignments: rows.slice(1) }, 'assignments.A01'],
    [{ ...draft, assignments: [...rows, rows[0]] }, 'assignments.2'],
    [{ ...draft, assignments: [...rows, assignment('A03', first, 'I01', 'R-C')] }, 'assignments.A03'],
    [
      { ...draft, assignments: [assignment('A01', first, null, null), rows[1]] },
      'assignments.A01.interviewerId',
    ],
    [{ ...draft, assignments: [{ ...rows[0], status: 'Proposed' }, rows[1]] }, 'assignments.A01.status'],
    [
      { ...draft, assignments: [assignment('A01', first, 'I01\u0000', 'R-A'), rows[1]] },
      'assignments.A01.interviewerId',
    ],
  ];
  for (const [body, field] of cases) {
    const reply = await request('exec', 'PUT', '/api/schedule', body);
    assert.deepEqual(code(reply), [400, 'VALIDATION'], field);
    assert.ok(Object.keys(reply.body.error.fields).includes(field), field);
  }
  const posted = [
    [{ revision: 1, window: fullWindow }, 'action'],
    [{ ...draft, action: 'generate' }, 'assignments'],
    [{ action: 'preview', revision: 1, window: fullWindow }, 'assignments'],
    ['{', 'body'],
  ];
  for (const [body, field] of posted) {
    const reply = await request('exec', 'POST', '/api/schedule/draft', body);
    assert.deepEqual(code(reply), [400, 'VALIDATION'], field);
    assert.ok(Object.keys(reply.body.error.fields).includes(field), field);
  }
  for (const alias of ['studentA', 'int-content']) {
    assert.deepEqual(code(await request(alias, 'GET', '/api/schedule')), [403, 'FORBIDDEN']);
    assert.deepEqual(code(await request(alias, 'PUT', '/api/schedule', draft)), [403, 'FORBIDDEN']);
    assert.deepEqual(code(await request(alias, 'POST', '/api/schedule/draft', draft)), [403, 'FORBIDDEN']);
  }
  assert.deepEqual(await readSchedulingState(pool), before);

  await screen({ A01: 'Rejected', A02: 'Rejected' });
  assert.deepEqual(code(await save(request, [], 1)), [409, 'NO_SHORTLIST']);
  await pool.query('DELETE FROM application_windows WHERE campaign_id = $1', [campaignId]);
  await pool.query('DELETE FROM interview_setups WHERE campaign_id = $1', [campaignId]);
  assert.deepEqual(code(await save(request, [], 1)), [409, 'SETUP_REQUIRED']);
  // The saved draft keeps its window even when no setup remains.
  const empty = await request('exec', 'GET', '/api/schedule');
  assert.deepEqual([empty.status, empty.body.window, empty.body.rows], [200, fullWindow, []]);

  const locked = await createSchedulingFixture(t, { stage: 'confirmed' });
  const frozen = await readSchedulingState(locked.pool);
  const generate = { action: 'generate', revision: 2, window: fullWindow };
  assert.deepEqual(code(await locked.request('exec', 'POST', '/api/schedule/draft', generate)), [
    409,
    'LOCKED',
  ]);
  assert.deepEqual(code(await save(locked.request, rows, 2)), [409, 'LOCKED']);
  assert.deepEqual(await readSchedulingState(locked.pool), frozen);
  const confirmed = await locked.request('exec', 'GET', '/api/schedule');
  assert.deepEqual([confirmed.body.state, confirmed.body.revision], ['Confirmed', 2]);
  assert.deepEqual(confirmed.body.counts, {
    total: 2,
    proposed: 0,
    unassigned: 0,
    conflict: 0,
    confirmed: 2,
  });
});

test('R6 export downloads the rechecked saved view as escaped CSV for the Executive only', async (t) => {
  const { request, pool, screen } = await arrange(t, studentPair);
  const header =
    'applicationId,applicantName,positionName,date,start,end,interviewerId,roomId,status,reasons';
  await pool.query(
    `UPDATE applications SET student_name = '=Student, "A"' WHERE campaign_id = $1 AND id = 'A01'`,
    [campaignId],
  );
  assert.equal(
    (await save(request, [assignment('A01', first, 'I01', 'R-A'), assignment('A02', first, 'I02', 'R-A')]))
      .status,
    200,
  );

  const reply = await request('exec', 'GET', '/api/schedule/export');
  assert.equal(reply.status, 200);
  assert.match(reply.headers.get('Content-Type'), /^text\/csv; charset=utf-8$/i);
  assert.equal(reply.headers.get('Content-Disposition'), 'attachment; filename="schedule.csv"');
  const overlap = 'A01 and A02 overlap for applicant U-A. | A01 and A02 overlap for room R-A.';
  assert.equal(
    reply.body,
    [
      header,
      `A01,"'=Student, ""A""",Content,2026-11-24,09:00,09:20,I01,R-A,Conflict,${overlap}`,
      `A02,Student A,Communications,2026-11-24,09:00,09:20,I02,R-A,Conflict,${overlap}`,
      '',
    ].join('\r\n'),
  );
  assert.deepEqual(code(await request('studentA', 'GET', '/api/schedule/export')), [403, 'FORBIDDEN']);
  assert.deepEqual(code(await request('exec', 'GET', '/api/schedule/export?id=A01')), [400, 'VALIDATION']);

  await screen({ A01: 'Rejected', A02: 'Rejected' });
  assert.equal((await request('exec', 'GET', '/api/schedule/export')).body, header + '\r\n');
});
