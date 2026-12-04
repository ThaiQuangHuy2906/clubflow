import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createApp } from '../../src/app.js';
import { readConfig } from '../../src/config.js';
import { lockCampaign } from '../../src/db/campaign.js';
import { withTransaction } from '../../src/db/transaction.js';
import { startHttpServer } from './http.js';
import { createSeedFixture } from './seed-fixture.js';

const { accounts } = JSON.parse(
  await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'),
);
const stages = new Set(['direct', 'reviewed', 'confirmed', 'past-interviews']);
const interviewDate = '2026-11-24';
const afterClose = '2026-11-21T00:00:00+07:00';
const assignments = [
  ['A01', 'I01', 'R-A', '09:00', '09:20'],
  ['A02', 'I02', 'R-B', '09:20', '09:40'],
];

async function prepareConfirmedSchedule(client, id) {
  await client.query(
    'INSERT INTO schedules (campaign_id, revision, interview_date, start_time, end_time) VALUES ($1, 2, $2, $3, $4)',
    [id, interviewDate, '09:00', '12:00'],
  );
  for (const [application, interviewer, room, start, end] of assignments) {
    const slot = interviewDate + '_' + start.replace(':', '') + '_' + end.replace(':', '');
    await client.query(
      'INSERT INTO schedule_assignments (campaign_id, application_id, slot_id, interviewer_id, room_id) VALUES ($1, $2, $3, $4, $5)',
      [id, application, slot, interviewer, room],
    );
    await client.query(
      'INSERT INTO interviews (campaign_id, id, application_id, interviewer_id, room_id, interview_date, start_time, end_time) ' +
        'VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
      [id, 'IV-' + application, application, interviewer, room, interviewDate, start, end],
    );
  }
  await client.query(
    'UPDATE campaigns SET server_time = $1, schedule_locked = true, results_revision = 1 WHERE id = $2',
    [afterClose, id],
  );
}

export async function createAppFixture(t, { stage = 'direct' } = {}) {
  assert.ok(stages.has(stage), 'Choose a supported foundation fixture stage');
  const { databaseUrl, pool, uploadDir, seed } = await createSeedFixture(t);
  await seed();
  if (stage !== 'direct') {
    await withTransaction(pool, async (client) => {
      const { id } = await lockCampaign(client);
      await client.query(
        'UPDATE applications SET status = CASE WHEN id = ANY($2::text[]) THEN $3 ELSE $4 END, screening_revision = 1 WHERE campaign_id = $1',
        [id, ['A01', 'A02'], 'Shortlisted', 'Rejected'],
      );
      await client.query('UPDATE campaigns SET can_begin = false WHERE id = $1', [id]);
      if (stage !== 'reviewed') await prepareConfirmedSchedule(client, id);
    });
  }

  const config = {
    ...readConfig(),
    databaseUrl,
    uploadDir,
    demoEnabled: true,
    jwtSecret: randomBytes(32).toString('hex'),
  };
  const baseUrl = await startHttpServer(t, createApp({ pool, config }));

  async function login(alias) {
    const account = accounts.find((item) => item.alias === alias);
    assert.ok(account, 'Expected a known test account alias');
    const response = await fetch(new URL('/api/auth/login', baseUrl), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: account.email, password: account.password }),
      signal: AbortSignal.timeout(5_000),
    });
    assert.equal(response.status, 200, 'The fixture user must sign in through the live API');
    const session = await response.json();
    assert.equal(session.user.id, account.id);
    assert.equal(session.user.role, account.role);
    assert.ok(typeof session.token === 'string' && session.token.length > 0, 'Expected a bearer token');
    return session;
  }

  if (stage === 'past-interviews') {
    const { token } = await login('exec');
    const response = await fetch(new URL('/api/demo/steps', baseUrl), {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'pastInterviews' }),
      signal: AbortSignal.timeout(5_000),
    });
    assert.equal(response.status, 200, 'The confirmed fixture must advance through the live API');
    assert.deepEqual(await response.json(), {
      action: 'pastInterviews',
      serverTime: '2026-11-24T12:01:00+07:00',
      canBegin: false,
    });
  }

  return { baseUrl, config, pool, uploadDir, login };
}
