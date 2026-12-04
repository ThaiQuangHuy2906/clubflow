import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import jwt from 'jsonwebtoken';
import { createAppFixture } from '../helpers/app-fixture.js';

const note = 'PA4 internal: verify the Content writing sample.';
const executiveRoutes = [
  ['GET', '/campaign/draft'],
  ['PUT', '/campaign/draft'],
  ['POST', '/campaign/publication'],
  ['GET', '/campaign/setup'],
  ['PUT', '/campaign/setup'],
  ['GET', '/applications/export'],
  ['PATCH', '/applications/A01/screening'],
  ['POST', '/applications/A01/screening/publication'],
  ['GET', '/schedule'],
  ['POST', '/schedule/draft'],
  ['PUT', '/schedule'],
  ['GET', '/schedule/export'],
  ['POST', '/schedule/confirmation'],
  ['GET', '/results'],
  ['PUT', '/applications/A01/result'],
  ['POST', '/results/publication'],
  ['POST', '/demo/steps'],
].map(([method, path]) => [method, path, 'studentB']);

const protectedRoutes = [
  ...executiveRoutes,
  ['POST', '/applications', 'exec'],
  ['GET', '/applications', 'int-comms'],
  ['GET', '/applications/A01', 'studentB'],
  ['GET', '/applications/A01/cv', 'int-comms'],
  ['GET', '/interviews', 'exec'],
  ['GET', '/interviews/IV-A01', 'int-comms'],
  ['POST', '/interviews/IV-A01/assessment', 'int-comms'],
  ['GET', '/notifications', 'exec'],
];

async function openFixture(t, options) {
  const { baseUrl, config, login } = await createAppFixture(t, options);
  const aliases = ['exec', 'studentA', 'studentB', 'int-content', 'int-comms'];
  const sessions = Object.fromEntries(
    await Promise.all(aliases.map(async (alias) => [alias, await login(alias)])),
  );
  function send(method, path, token, body) {
    const headers = {};
    if (token !== undefined) headers.Authorization = 'Bearer ' + token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    return fetch(new URL('/api' + path, baseUrl), {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(5_000),
    });
  }
  async function json(alias, method, path, expected, body) {
    const response = await send(method, path, sessions[alias]?.token, body);
    const value = await response.json();
    assert.equal(response.status, expected, [alias, method, path, value.error?.code].join(' '));
    return value;
  }
  return { config, send, json, sessions };
}

test('S4 every protected operation rejects invalid sessions and enforces its role or resource scope', async (t) => {
  const { config, send, json, sessions } = await openFixture(t, { stage: 'confirmed' });
  const signing = { algorithm: 'HS256', subject: sessions.exec.user.id, expiresIn: 60 };
  const [header, , signature] = sessions.exec.token.split('.');
  const replacement = Buffer.from(JSON.stringify({ sub: sessions.studentA.user.id })).toString('base64url');
  const authentication = [
    ['missing', undefined],
    ['modified claims', [header, replacement, signature].join('.')],
    ['different signing key', jwt.sign({}, randomBytes(32), signing)],
    ['expired', jwt.sign({}, config.jwtSecret, { ...signing, expiresIn: -1 })],
    ['unsigned', jwt.sign({}, '', { algorithm: 'none', subject: signing.subject, expiresIn: 60 })],
  ];
  const initial = await json('exec', 'GET', '/campaign/draft', 200);
  assert.equal((await json('int-content', 'GET', '/interviews/IV-A01', 200)).id, 'IV-A01');
  assert.equal((await json(undefined, 'GET', '/campaign', 200)).campaign.id, 'CF-2026-01');
  assert.equal(protectedRoutes.length, 25);

  for (const [method, path, refusedAlias] of protectedRoutes) {
    const responses = await Promise.all(
      authentication.map(async ([label, token]) => [
        label,
        await send(method, path, token),
        401,
        'UNAUTHENTICATED',
      ]),
    );
    responses.push([refusedAlias, await send(method, path, sessions[refusedAlias].token), 403, 'FORBIDDEN']);
    for (const [label, response, status, code] of responses) {
      const { error } = await response.json();
      assert.deepEqual(
        [response.status, error.code, error.fields],
        [status, code, {}],
        [label, method, path].join(' '),
      );
    }
  }
  const invalidPublicSession = await send('GET', '/campaign', authentication[1][1]);
  assert.equal(invalidPublicSession.status, 401);
  await invalidPublicSession.json();
  assert.deepEqual(await json('exec', 'GET', '/campaign/draft', 200), initial);
});

test('R7/R8 screening, confirmation, assigned CV access, assessment and final release work through the real API', async (t) => {
  const { send, json, sessions } = await openFixture(t);

  async function checkPrivacy(confirmed) {
    const paths = {
      studentA: ['/campaign', '/applications', '/applications/A01', '/applications/A02', '/notifications'],
      studentB: ['/campaign', '/applications', '/applications/A03', '/notifications'],
      'int-content': ['/campaign', '/interviews', ...(confirmed ? ['/interviews/IV-A01'] : [])],
      'int-comms': ['/campaign', '/interviews', ...(confirmed ? ['/interviews/IV-A02'] : [])],
    };
    for (const [alias, urls] of Object.entries(paths)) {
      for (const path of urls) {
        const value = await json(alias, 'GET', path, 200);
        assert.ok(!JSON.stringify(value).includes(note), `${alias} ${path}`);
      }
    }
  }

  assert.equal((await json('exec', 'GET', '/applications/A01', 200)).privateNote, note);
  for (const [id, status] of [
    ['A01', 'Shortlisted'],
    ['A02', 'Shortlisted'],
    ['A03', 'Rejected'],
  ]) {
    const { revision } = await json('exec', 'PATCH', `/applications/${id}/screening`, 200, { status });
    await json('exec', 'POST', `/applications/${id}/screening/publication`, 200, { revision });
  }
  await checkPrivacy(false);
  await json('int-content', 'GET', '/applications/A01/cv', 403);

  const initial = await json('exec', 'GET', '/schedule', 200);
  const preview = await json('exec', 'POST', '/schedule/draft', 200, {
    action: 'generate',
    revision: initial.revision,
    window: initial.window,
  });
  assert.deepEqual(
    preview.rows.map(({ applicationId, status }) => [applicationId, status]),
    [
      ['A01', 'Proposed'],
      ['A02', 'Proposed'],
    ],
  );
  const draft = await json('exec', 'PUT', '/schedule', 200, {
    revision: initial.revision,
    window: preview.window,
    assignments: preview.rows.map(({ applicationId, slotId, interviewerId, roomId }) => ({
      applicationId,
      slotId,
      interviewerId: applicationId === 'A02' ? 'I02' : interviewerId,
      roomId,
    })),
  });
  const blocked = await json('exec', 'POST', '/schedule/confirmation', 409, { revision: draft.revision });
  assert.equal(blocked.error.code, 'CONFIRMATION_BLOCKED');
  assert.ok(blocked.error.fields.deadline);
  await json('exec', 'POST', '/demo/steps', 200, { action: 'pastClose' });
  const confirmed = await json('exec', 'POST', '/schedule/confirmation', 200, { revision: draft.revision });
  assert.equal(confirmed.state, 'Confirmed');
  assert.equal(confirmed.revision, draft.revision + 1);
  assert.equal(
    (await json('exec', 'PATCH', '/applications/A01/screening', 409, { status: 'Rejected' })).error.code,
    'LOCKED',
  );
  await checkPrivacy(true);

  const sample = await readFile(new URL('../../../mock/data/sample-cv.pdf', import.meta.url));
  const cv = await send('GET', '/applications/A01/cv', sessions['int-content'].token);
  assert.equal(cv.status, 200);
  assert.equal(cv.headers.get('content-type'), 'application/pdf');
  assert.deepEqual(Buffer.from(await cv.arrayBuffer()), sample);
  await json('int-comms', 'GET', '/applications/A01/cv', 403);

  const feedback = { feedback: 'Clear writing sample.' };
  assert.equal(
    (await json('int-content', 'POST', '/interviews/IV-A01/assessment', 409, feedback)).error.code,
    'INTERVIEW_NOT_ENDED',
  );
  await json('exec', 'POST', '/demo/steps', 200, { action: 'pastInterviews' });
  await json('int-comms', 'POST', '/interviews/IV-A01/assessment', 403, feedback);
  const assessed = await json('int-content', 'POST', '/interviews/IV-A01/assessment', 201, feedback);
  assert.equal(assessed.assessment.feedback, feedback.feedback);
  await checkPrivacy(true);
  await json('exec', 'PUT', '/applications/A01/result', 200, { decision: 'Pass' });
  await json('exec', 'PUT', '/applications/A02/result', 200, { caseStatus: 'Attended', decision: 'Fail' });
  assert.equal((await json('studentA', 'GET', '/notifications', 200)).total, 0);
  assert.equal((await json('studentA', 'GET', '/applications/A01', 200)).result, null);
  const board = await json('exec', 'GET', '/results', 200);
  assert.equal(board.items[0].assessment.feedback, feedback.feedback);
  const releases = await Promise.all(
    [0, 1].map(() => json('exec', 'POST', '/results/publication', 200, { revision: board.revision })),
  );
  assert.deepEqual(releases[0], releases[1]);
  assert.equal(releases[0].revision, board.revision);
  assert.ok(releases[0].publishedAt);
  const { items } = await json('studentA', 'GET', '/notifications', 200);
  assert.deepEqual(
    items.map(({ applicationId, result }) => [applicationId, result]),
    [
      ['A01', 'Pass'],
      ['A02', 'Fail'],
    ],
  );
  assert.equal((await json('studentB', 'GET', '/notifications', 200)).total, 0);
});
