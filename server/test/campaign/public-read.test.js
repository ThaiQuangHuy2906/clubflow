import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const { campaignId, campaign, accounts, settings } = JSON.parse(
  await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'),
);
const publicPath = '/api/campaign';
const draftPath = '/api/campaign/draft';
const publicationPath = '/api/campaign/publication';
const publishedCampaign = { id: campaignId, ...campaign };
const offeredWindows = settings.availabilityWindows.map(({ start, end }) => ({
  id: ['W-' + settings.date, start.replace(':', ''), end.replace(':', '')].join('_'),
  date: settings.date,
  start,
  end,
}));

async function request(baseUrl, path, { token, method = 'GET', form } = {}) {
  const headers = {};
  if (token !== undefined) headers.Authorization = 'Bearer ' + token;
  if (form !== undefined) headers['Content-Type'] = 'application/json';
  const response = await fetch(new URL(path, baseUrl), {
    method,
    headers,
    body: form === undefined ? undefined : JSON.stringify(form),
    signal: AbortSignal.timeout(5_000),
  });
  assert.match(response.headers.get('Content-Type') ?? '', /^application\/json\b/i);
  return {
    status: response.status,
    cache: response.headers.get('Cache-Control'),
    body: await response.json(),
  };
}

async function readCampaignState(pool) {
  const {
    rows: [state],
  } = await pool.query(
    `SELECT to_jsonb(c) AS runtime,
            (SELECT jsonb_agg(to_jsonb(s) ORDER BY s.kind)
             FROM campaign_snapshots s WHERE s.campaign_id = $1) AS snapshots,
            (SELECT jsonb_agg(to_jsonb(d) ORDER BY d.kind, d.sort_order)
             FROM departments d WHERE d.campaign_id = $1) AS departments,
            (SELECT jsonb_agg(to_jsonb(p) ORDER BY p.kind, p.department_id, p.sort_order)
             FROM snapshot_positions p WHERE p.campaign_id = $1) AS positions
     FROM campaigns c WHERE c.id = $1`,
    [campaignId],
  );
  return state;
}

function describeResponse(label, { status, body }) {
  return [label, status, body.error?.code ?? null];
}

test('S4 serves a published-only campaign view and restricts prefill to the current Applicant', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t);
  const executive = await login('exec');
  const interviewer = await login('int-content');
  const studentA = await login('studentA');
  const studentB = await login('studentB');
  const edited = await request(baseUrl, draftPath, {
    token: executive.token,
    method: 'PUT',
    form: { ...campaign, name: 'Private draft title' },
  });
  assert.equal(edited.status, 200);
  assert.equal(edited.body.draft.name, 'Private draft title');
  assert.equal(edited.body.published, true);

  const before = await readCampaignState(pool);
  const anonymous = await request(baseUrl, publicPath);
  const executiveView = await request(baseUrl, publicPath, { token: executive.token });
  const interviewerView = await request(baseUrl, publicPath, { token: interviewer.token });
  const applicantA = await request(baseUrl, publicPath, { token: studentA.token });
  const applicantB = await request(baseUrl, publicPath, { token: studentB.token });
  const invalid = await request(baseUrl, publicPath, { token: 'invalid-test-token' });
  assert.deepEqual(await readCampaignState(pool), before);
  assert.deepEqual(
    [
      describeResponse('anonymous', anonymous),
      describeResponse('Executive', executiveView),
      describeResponse('Interviewer', interviewerView),
      describeResponse('Applicant A', applicantA),
      describeResponse('Applicant B', applicantB),
      describeResponse('invalid token', invalid),
    ],
    [
      ['anonymous', 200, null],
      ['Executive', 200, null],
      ['Interviewer', 200, null],
      ['Applicant A', 200, null],
      ['Applicant B', 200, null],
      ['invalid token', 401, 'UNAUTHENTICATED'],
    ],
    'Public campaign role projections must be available with the documented access boundaries',
  );

  const expected = { campaign: publishedCampaign, acceptingApplications: true };
  for (const response of [anonymous, executiveView, interviewerView]) {
    assert.deepEqual(response.body, expected);
  }
  for (const [alias, response] of [
    ['studentA', applicantA],
    ['studentB', applicantB],
  ]) {
    const profile = accounts.find((account) => account.alias === alias).profile;
    assert.deepEqual(response.body, { ...expected, profile, availabilityWindows: offeredWindows });
    assert.match(response.cache ?? '', /\b(?:no-store|private)\b/i);
  }
});

test('C1 returns no campaign before publication while still giving the Applicant prefill', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t);
  const executive = await login('exec');
  const applicant = await login('studentA');
  const reset = await request(baseUrl, '/api/demo/steps', {
    token: executive.token,
    method: 'POST',
    form: { action: 'beginCreation' },
  });
  assert.equal(reset.status, 200);
  const before = await readCampaignState(pool);
  assert.equal(before.snapshots, null);

  const anonymous = await request(baseUrl, publicPath);
  const applicantView = await request(baseUrl, publicPath, { token: applicant.token });
  assert.deepEqual(await readCampaignState(pool), before);
  assert.deepEqual(
    [describeResponse('anonymous', anonymous), describeResponse('Applicant', applicantView)],
    [
      ['anonymous', 200, null],
      ['Applicant', 200, null],
    ],
    'Public and Applicant reads must succeed before the first publication',
  );
  const expected = { campaign: null, acceptingApplications: false };
  assert.deepEqual(anonymous.body, expected);
  assert.deepEqual(applicantView.body, {
    ...expected,
    profile: accounts.find((account) => account.alias === 'studentA').profile,
    availabilityWindows: [],
  });
});

test('R1 reads the published campaign at the inclusive opening and exclusive closing instants', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t);
  const executive = await login('exec');
  const results = [];
  for (const [label, dates, acceptingApplications] of [
    ['before opening', { opensAt: '2026-11-16T08:00:00.000001+07:00' }, false],
    ['at opening', { opensAt: '2026-11-16T01:00:00Z' }, true],
    ['before closing', { closesAt: '2026-11-16T08:00:00.000001+07:00' }, true],
    ['at closing', { closesAt: '2026-11-16T01:00:00Z' }, false],
  ]) {
    const form = { ...campaign, ...dates };
    const write = await request(baseUrl, publicationPath, { token: executive.token, method: 'POST', form });
    assert.equal(write.status, 200, label + ' publication must succeed');
    assert.equal(write.body.serverTime, '2026-11-16T08:00:00+07:00');
    const before = await readCampaignState(pool);
    const response = await request(baseUrl, publicPath);
    assert.deepEqual(await readCampaignState(pool), before);
    results.push({ label, form, acceptingApplications, response });
  }
  assert.deepEqual(
    results.map(({ label, response }) => describeResponse(label, response)),
    [
      ['before opening', 200, null],
      ['at opening', 200, null],
      ['before closing', 200, null],
      ['at closing', 200, null],
    ],
    'The public campaign must remain visible at every intake boundary',
  );
  for (const { form, acceptingApplications, response } of results) {
    assert.deepEqual(response.body, { campaign: { id: campaignId, ...form }, acceptingApplications });
  }
});

test('R7 keeps a confirmed campaign visible while closing its intake inside the date window', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t, { stage: 'confirmed' });
  const executive = await login('exec');
  const { rowCount } = await pool.query(
    'UPDATE campaigns SET server_time = $1 WHERE id = $2 AND schedule_locked',
    ['2026-11-16T08:00:00+07:00', campaignId],
  );
  assert.equal(rowCount, 1);
  const draft = await request(baseUrl, draftPath, { token: executive.token });
  assert.equal(draft.status, 200);
  assert.equal(draft.body.locked, true);
  assert.equal(draft.body.serverTime, '2026-11-16T08:00:00+07:00');
  const before = await readCampaignState(pool);
  const saved = await request(baseUrl, draftPath, { token: executive.token, method: 'PUT', form: campaign });
  const published = await request(baseUrl, publicationPath, {
    token: executive.token,
    method: 'POST',
    form: campaign,
  });
  assert.equal(saved.status, 409);
  assert.equal(saved.body.error.code, 'LOCKED');
  assert.equal(published.status, 409);
  assert.equal(published.body.error.code, 'LOCKED');
  const response = await request(baseUrl, publicPath);
  assert.deepEqual(await readCampaignState(pool), before);
  assert.deepEqual(
    describeResponse('confirmed campaign', response),
    ['confirmed campaign', 200, null],
    'Confirmation must close intake without hiding the published campaign',
  );
  assert.deepEqual(response.body, { campaign: publishedCampaign, acceptingApplications: false });
});
