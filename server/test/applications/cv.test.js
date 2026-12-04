import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

test('R4/S4/S5 serves exact private CV bytes only to the owner, Executive or assigned Interviewer', async (t) => {
  const direct = await createAppFixture(t);
  const confirmed = await createAppFixture(t, { stage: 'confirmed' });
  const pdf = await readFile(new URL('../../../mock/data/sample-cv.pdf', import.meta.url));
  const cases = [
    { label: 'owner', fixture: direct, alias: 'studentA', id: 'A01', status: 200 },
    { label: 'Executive', fixture: direct, alias: 'exec', id: 'A01', status: 200 },
    { label: 'other Applicant', fixture: direct, alias: 'studentB', id: 'A01', status: 403 },
    { label: 'before confirmation', fixture: direct, alias: 'int-content', id: 'A01', status: 403 },
    { label: 'assigned Interviewer', fixture: confirmed, alias: 'int-content', id: 'A01', status: 200 },
    {
      label: 'same owner but other assignment',
      fixture: confirmed,
      alias: 'int-content',
      id: 'A02',
      status: 403,
    },
    { label: 'other Interviewer', fixture: confirmed, alias: 'int-comms', id: 'A01', status: 403 },
    { label: 'missing application', fixture: direct, alias: 'exec', id: 'A99', status: 404 },
    { label: 'signed out', fixture: direct, id: 'A01', status: 401 },
  ];
  const responses = await Promise.all(
    cases.map(async ({ fixture, alias, id }) => {
      const headers = {};
      if (alias) {
        const { token } = await fixture.login(alias);
        headers.Authorization = 'Bearer ' + token;
      }
      const response = await fetch(new URL('/api/applications/' + id + '/cv', fixture.baseUrl), {
        headers,
        signal: AbortSignal.timeout(5_000),
      });
      return {
        status: response.status,
        type: response.headers.get('content-type'),
        disposition: response.headers.get('content-disposition'),
        body: Buffer.from(await response.arrayBuffer()),
      };
    }),
  );
  for (const [index, { label, status }] of cases.entries()) {
    t.diagnostic(`${label}: HTTP ${responses[index].status} (expected ${status})`);
  }
  assert.deepEqual(
    responses.map(({ status }) => status),
    cases.map(({ status }) => status),
  );

  const codes = { 401: 'UNAUTHENTICATED', 403: 'FORBIDDEN', 404: 'NOT_FOUND' };
  for (const { status, type, disposition, body } of responses) {
    if (status === 200) {
      assert.equal(type, 'application/pdf');
      assert.equal(disposition, 'attachment; filename="cv.pdf"');
      assert.deepEqual(body, pdf);
    } else {
      assert.equal(disposition, null);
      assert.equal(JSON.parse(body.toString()).error.code, codes[status]);
    }
  }
});
