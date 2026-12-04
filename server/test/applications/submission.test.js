import assert from 'node:assert/strict';
import { Blob } from 'node:buffer';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const { FormData } = globalThis;
const offeredWindows = ['W-2026-11-24_0900_0920', 'W-2026-11-24_0920_0940', 'W-2026-11-24_0940_1000'];

test('R2 accepts 300 motivation words and rejects 301 without writing an application or CV', async (t) => {
  const { baseUrl, login, pool, uploadDir } = await createAppFixture(t);
  const { token } = await login('studentA');
  const headers = { Authorization: 'Bearer ' + token };
  const campaignResponse = await fetch(new URL('/api/campaign', baseUrl), {
    headers,
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(campaignResponse.status, 200);
  const campaign = await campaignResponse.json();
  assert.equal(campaign.acceptingApplications, true);
  assert.equal(campaign.profile.studentNumber, 'ST01');
  assert.ok(
    campaign.campaign.departments.some(({ positions }) => positions.some(({ id }) => id === 'events')),
  );
  const windowIds = campaign.availabilityWindows.map(({ id }) => id);
  assert.ok(offeredWindows.every((id) => windowIds.includes(id)));

  const pdf = await readFile(new URL('../../../mock/data/sample-cv.pdf', import.meta.url));
  const motivation = Array(300).fill('volunteer').join(' ');
  function submit(text) {
    const body = new FormData();
    body.set('positionId', 'events');
    body.set('email', 'studenta@clubflow.test');
    body.set('phone', '0900000001');
    body.set('motivation', text);
    for (const id of offeredWindows) body.append('availabilityWindowIds', id);
    body.set('cv', new Blob([pdf], { type: 'application/pdf' }), 'cv.pdf');
    return fetch(new URL('/api/applications', baseUrl), {
      method: 'POST',
      headers,
      body,
      signal: AbortSignal.timeout(5_000),
    });
  }

  const existingApplications = await pool.query('SELECT id, cv_storage_key FROM applications ORDER BY id');
  const existingFiles = (await readdir(uploadDir)).sort();
  const rejected = await submit(motivation + '\u2003extra');
  const rejection = await rejected.json();
  const afterRejection = await pool.query('SELECT id, cv_storage_key FROM applications ORDER BY id');
  const filesAfterRejection = (await readdir(uploadDir)).sort();
  const accepted = await submit(motivation);
  const acceptance = await accepted.json();

  t.diagnostic('Applicant sign-in and open campaign: HTTP 200');
  t.diagnostic(`301 words: HTTP ${rejected.status} ${rejection.error?.code ?? ''}`.trimEnd());
  t.diagnostic(`300 words: HTTP ${accepted.status} ${acceptance.error?.code ?? ''}`.trimEnd());
  assert.deepEqual(afterRejection.rows, existingApplications.rows);
  assert.deepEqual(filesAfterRejection, existingFiles);
  t.diagnostic('Application rows and private CV directory entries unchanged after the 301-word request');

  assert.equal(
    rejected.status,
    400,
    `Expected motivation validation, received ${rejection.error?.code} (300-word control: HTTP ${accepted.status})`,
  );
  assert.equal(rejection.error.code, 'VALIDATION');
  assert.deepEqual(Object.keys(rejection.error.fields), ['motivation']);
  assert.ok(rejection.error.fields.motivation);

  assert.equal(accepted.status, 201, 'The same application with exactly 300 words must be accepted');
  assert.deepEqual(acceptance, { id: 'A04', created: true });
  const { rows } = await pool.query('SELECT motivation, status FROM applications WHERE id = $1', ['A04']);
  assert.deepEqual(rows, [{ motivation, status: 'Submitted' }]);
});
