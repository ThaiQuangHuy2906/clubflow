import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

test('R8 releases one reviewed results snapshot and one owner notice per eligible application', async (t) => {
  const { baseUrl, login, pool } = await createAppFixture(t, { stage: 'past-interviews' });
  const [executive, owner, other, interviewer] = await Promise.all(
    ['exec', 'studentA', 'studentB', 'int-content'].map(login),
  );
  await pool.query(
    "INSERT INTO assessments (campaign_id, interview_id, feedback, submitted_at) SELECT id, 'IV-A01', $1, server_time FROM campaigns",
    ['Fixture assessment'],
  );
  async function call(path, user, method = 'GET', body) {
    const response = await fetch(new URL('/api' + path, baseUrl), {
      method,
      headers: { Authorization: 'Bearer ' + user.token, ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(5_000),
    });
    return { status: response.status, body: await response.json() };
  }
  const current = await call('/applications/A01', owner);
  assert.equal(current.status, 200);
  assert.equal(current.body.result, null);
  assert.equal(current.body.interview.id, 'IV-A01');
  const [board, notices, outsider] = await Promise.all([
    call('/results', executive),
    call('/notifications', owner),
    call('/results', other),
  ]);
  t.diagnostic(
    'Board: ' + board.status + '; owner inbox: ' + notices.status + '; Applicant board: ' + outsider.status,
  );
  assert.deepEqual([board.status, notices.status, outsider.status], [200, 200, 403]);
  assert.deepEqual(notices.body, { items: [], total: 0 });
  assert.deepEqual(
    board.body.items.map(({ applicationId, caseStatus }) => [applicationId, caseStatus]),
    [
      ['A01', 'Attended'],
      ['A02', 'NeedsReview'],
    ],
  );
  assert.equal(board.body.items[0].assessment.feedback, 'Fixture assessment');
  assert.equal(board.body.publishedAt, null);

  const absent = await call('/applications/A01/result', executive, 'PUT', { caseStatus: 'Absent' });
  assert.equal(absent.status, 409);
  assert.equal(absent.body.error.code, 'CASE_CONFLICT');
  assert.deepEqual((await call('/results', executive)).body, board.body);
  const excluded = await call('/applications/A03/result', executive, 'PUT', { decision: 'Pass' });
  assert.equal(excluded.status, 409);
  assert.equal(excluded.body.error.code, 'RESULT_NOT_READY');
  assert.equal((await call('/applications/A01/result', executive, 'PUT', { decision: 'Pass' })).status, 200);
  assert.equal(
    (await call('/applications/A02/result', executive, 'PUT', { caseStatus: 'Attended' })).status,
    200,
  );
  const incomplete = await call('/results', executive);
  const blocked = await call('/results/publication', executive, 'POST', {
    revision: incomplete.body.revision,
  });
  assert.equal(blocked.status, 409);
  assert.equal(blocked.body.error.code, 'PUBLICATION_BLOCKED');
  assert.deepEqual(Object.keys(blocked.body.error.fields), ['applications.A02.decision']);
  const completed = await call('/applications/A02/result', executive, 'PUT', { decision: 'Fail' });
  assert.equal(completed.status, 200);
  assert.equal(completed.body.assessment, null);
  const reviewed = await call('/results', executive);
  assert.equal(reviewed.body.revision, board.body.revision + 3);
  assert.deepEqual(await call('/applications/A01', owner), current);
  assert.deepEqual((await call('/notifications', owner)).body, notices.body);
  const stale = await call('/results/publication', executive, 'POST', { revision: incomplete.body.revision });
  assert.equal(stale.status, 409);
  assert.equal(stale.body.error.code, 'STALE_REVISION');

  const publish = () => call('/results/publication', executive, 'POST', { revision: reviewed.body.revision });
  const [first, second] = await Promise.all([publish(), publish()]);
  assert.equal(first.status, 200);
  assert.ok(first.body.publishedAt);
  assert.equal(first.body.revision, reviewed.body.revision);
  assert.deepEqual(second, first);
  assert.deepEqual(await publish(), first);
  const released = await call('/notifications', owner);
  assert.deepEqual(released.body, {
    items: [
      {
        id: 'N-A01',
        applicationId: 'A01',
        positionId: 'content',
        kind: 'resultPublished',
        result: 'Pass',
        createdAt: first.body.publishedAt,
      },
      {
        id: 'N-A02',
        applicationId: 'A02',
        positionId: 'comms',
        kind: 'resultPublished',
        result: 'Fail',
        createdAt: first.body.publishedAt,
      },
    ],
    total: 2,
  });
  assert.deepEqual((await call('/notifications', other)).body, { items: [], total: 0 });
  assert.equal((await call('/notifications', interviewer)).status, 403);
  assert.equal((await call('/applications/A01', other)).status, 403);
  assert.deepEqual(
    (await call('/applications', owner)).body.items.map(({ result }) => result),
    ['Pass', 'Fail'],
  );
  const locked = await call('/applications/A01/result', executive, 'PUT', { decision: 'Fail' });
  assert.equal(locked.status, 409);
  assert.equal(locked.body.error.code, 'RESULTS_PUBLISHED');
  assert.equal((await pool.query('SELECT id FROM notifications')).rowCount, 2);
});
