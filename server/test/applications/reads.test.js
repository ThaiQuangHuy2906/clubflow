import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const privateNote = 'PA4 internal: verify the Content writing sample.';
const list = '/api/applications';
const applicantRowKeys = [
  'applicantReason',
  'campaignId',
  'id',
  'interview',
  'positionId',
  'positionName',
  'result',
  'status',
  'submittedAt',
].sort();
const executiveRowKeys = [
  'applicantId',
  'campaignId',
  'id',
  'interview',
  'positionId',
  'positionName',
  'result',
  'status',
  'studentName',
  'studentNumber',
  'submittedAt',
].sort();

test('R4/S4 scopes application lists and details by role and keeps unpublished screening private', async (t) => {
  const { baseUrl, login } = await createAppFixture(t, { stage: 'reviewed' });
  const [studentA, studentB, executive, interviewer] = await Promise.all(
    ['studentA', 'studentB', 'exec', 'int-content'].map((alias) => login(alias)),
  );
  const cases = [
    { name: 'Applicant A list', path: list, session: studentA, status: 200 },
    { name: 'Applicant B list', path: list, session: studentB, status: 200 },
    {
      name: 'Executive filtered page',
      path: list + '?q=Student&status=Shortlisted&sort=id&order=desc&page=2&pageSize=1',
      session: executive,
      status: 200,
    },
    {
      name: 'Applicant list with filter',
      path: list + '?status=Shortlisted',
      session: studentA,
      status: 400,
    },
    { name: 'Executive invalid page size', path: list + '?pageSize=101', session: executive, status: 400 },
    { name: 'Interviewer list', path: list, session: interviewer, status: 403 },
    { name: 'Owner detail', path: list + '/A01', session: studentA, status: 200 },
    { name: 'Executive detail', path: list + '/A01', session: executive, status: 200 },
    { name: 'Other Applicant detail', path: list + '/A01', session: studentB, status: 403 },
    { name: 'Interviewer detail', path: list + '/A01', session: interviewer, status: 403 },
    { name: 'Missing application', path: list + '/A99', session: executive, status: 404 },
    { name: 'Signed-out list', path: list, status: 401 },
  ];
  const responses = await Promise.all(
    cases.map(async ({ name, path, session, status: expected }) => {
      const headers = session ? { Authorization: 'Bearer ' + session.token } : {};
      const response = await fetch(new URL(path, baseUrl), { headers, signal: AbortSignal.timeout(5_000) });
      return { name, expected, status: response.status, body: await response.json() };
    }),
  );
  for (const { name, status, expected } of responses) {
    t.diagnostic(`${name}: HTTP ${status} (expected ${expected})`);
  }
  assert.deepEqual(
    responses.map(({ status }) => status),
    responses.map(({ expected }) => expected),
  );

  const byName = new Map(responses.map(({ name, body }) => [name, body]));
  for (const [name, ids] of [
    ['Applicant A list', ['A01', 'A02']],
    ['Applicant B list', ['A03']],
  ]) {
    const body = byName.get(name);
    assert.deepEqual(Object.keys(body).sort(), ['items', 'total']);
    assert.equal(body.total, ids.length);
    assert.deepEqual(
      body.items.map(({ id }) => id),
      ids,
    );
    for (const item of body.items) {
      assert.deepEqual(Object.keys(item).sort(), applicantRowKeys);
      assert.equal(item.status, 'Submitted');
      assert.equal(item.applicantReason, null);
      assert.equal(item.interview, null);
      assert.equal(item.result, null);
    }
  }

  const { items, ...metadata } = byName.get('Executive filtered page');
  assert.deepEqual(metadata, {
    total: 2,
    page: 2,
    pageSize: 1,
    locked: false,
    statistics: { applications: 3, applicants: 2, submitted: 0, shortlisted: 2, rejected: 1 },
  });
  assert.equal(items.length, 1);
  assert.deepEqual(Object.keys(items[0]).sort(), executiveRowKeys);
  assert.equal(items[0].id, 'A01');
  assert.equal(items[0].applicantId, 'U-A');
  assert.equal(items[0].status, 'Shortlisted');

  const ownerDetail = {
    id: 'A01',
    campaignId: 'CF-2026-01',
    positionId: 'content',
    positionName: 'Content',
    submittedAt: '2026-11-16T08:00:00+07:00',
    status: 'Submitted',
    applicantReason: null,
    interview: null,
    result: null,
    studentName: 'Student A',
    studentNumber: 'ST01',
    faculty: 'Information Technology',
    email: 'studenta@clubflow.test',
    phone: '0900000001',
    motivation: 'I enjoy working with the club.',
    availabilityWindowIds: ['W-2026-11-24_0900_0920', 'W-2026-11-24_0920_0940', 'W-2026-11-24_0940_1000'],
    cvFileName: 'cv.pdf',
  };
  assert.deepEqual(byName.get('Owner detail'), ownerDetail);
  assert.deepEqual(byName.get('Executive detail'), {
    ...ownerDetail,
    applicantId: 'U-A',
    status: 'Shortlisted',
    privateNote,
    revision: 1,
    publishedScreening: null,
    locked: false,
  });

  const codes = { 400: 'VALIDATION', 401: 'UNAUTHENTICATED', 403: 'FORBIDDEN', 404: 'NOT_FOUND' };
  for (const { name, status, body } of responses) {
    if (status >= 400) assert.equal(body.error.code, codes[status]);
    if (name !== 'Executive detail') assert.ok(!JSON.stringify(body).includes(privateNote), name);
  }
  assert.ok(byName.get('Applicant list with filter').error.fields.status);
  assert.ok(byName.get('Executive invalid page size').error.fields.pageSize);
});
