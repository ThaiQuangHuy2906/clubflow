import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

test('R4/R7/S4 isolates screening revisions, rejects stale release, and exports only public review columns', async (t) => {
  const { baseUrl, login } = await createAppFixture(t);
  const [executive, owner, other] = await Promise.all(['exec', 'studentA', 'studentB'].map(login));
  const root = '/api/applications';
  const review = root + '/A01/screening';
  const marker = 'Private screening marker';
  async function request(path, session, method = 'GET', body) {
    const headers = { Authorization: 'Bearer ' + session.token };
    if (body) headers['Content-Type'] = 'application/json';
    return fetch(new URL(path, baseUrl), {
      method,
      headers,
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(5_000),
    });
  }
  const sibling = await request(root + '/A02', executive);
  assert.equal(sibling.status, 200);
  const siblingBefore = await sibling.json();
  const [saved, forbidden, csv] = await Promise.all([
    request(review, executive, 'PATCH', {
      status: 'Rejected',
      applicantReason: 'Original reason',
      privateNote: marker,
    }),
    request(review, other, 'PATCH', { status: 'Shortlisted' }),
    request(root + '/export?positionId=content&sort=id&order=desc', executive),
  ]);
  t.diagnostic(`Save: ${saved.status}; other Applicant: ${forbidden.status}; CSV: ${csv.status}`);
  assert.deepEqual([saved.status, forbidden.status, csv.status], [200, 403, 200]);
  const first = await saved.json();
  assert.equal(first.revision, 1);
  assert.equal(first.publishedScreening, null);
  assert.equal(first.privateNote, marker);
  assert.match(csv.headers.get('content-type'), /^text\/csv\b/);
  const csvBody = await csv.text();
  assert.match(
    csvBody,
    /^applicationId,applicantId,studentName,studentNumber,positionId,positionName,submittedAt,status\r\n/,
  );
  assert.deepEqual(
    csvBody
      .trimEnd()
      .split('\r\n')
      .slice(1)
      .map((row) => row.split(',')[0]),
    ['A03', 'A01'],
  );
  assert.ok(!csvBody.includes(marker));
  const invalidCsv = await request(root + '/export?page=1', executive);
  assert.equal(invalidCsv.status, 400);
  assert.equal((await invalidCsv.json()).error.code, 'VALIDATION');
  assert.equal((await request(root + '/export', owner)).status, 403);
  const before = await (await request(root + '/A01', owner)).json();
  assert.equal(before.status, 'Submitted');
  const edited = await request(review, executive, 'PATCH', { applicantReason: 'Revised reason' });
  assert.equal(edited.status, 200);
  const second = await edited.json();
  assert.equal(second.revision, 2);
  const note = await request(review, executive, 'PATCH', { privateNote: 'Updated private marker' });
  assert.equal((await note.json()).revision, second.revision);
  const stale = await request(review + '/publication', executive, 'POST', { revision: first.revision });
  assert.equal(stale.status, 409);
  assert.equal((await stale.json()).error.code, 'STALE_REVISION');
  assert.deepEqual(await (await request(root + '/A01', owner)).json(), before);
  for (let attempt = 0; attempt < 2; attempt++) {
    const release = await request(review + '/publication', executive, 'POST', { revision: second.revision });
    assert.equal(release.status, 200);
    const body = await release.json();
    assert.deepEqual(body.publishedScreening, { status: 'Rejected', applicantReason: 'Revised reason' });
    assert.equal(body.revision, second.revision);
  }
  const visible = await (await request(root + '/A01', owner)).json();
  assert.equal(visible.status, 'Rejected');
  assert.equal(visible.applicantReason, 'Revised reason');
  assert.ok(!JSON.stringify(visible).includes('private'));
  assert.deepEqual(await (await request(root + '/A02', executive)).json(), siblingBefore);

  const confirmed = await createAppFixture(t, { stage: 'confirmed' });
  const confirmedExecutive = await confirmed.login('exec');
  const locked = await fetch(new URL(review, confirmed.baseUrl), {
    method: 'PATCH',
    headers: { Authorization: 'Bearer ' + confirmedExecutive.token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ privateNote: 'Locked' }),
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(locked.status, 409);
  assert.equal((await locked.json()).error.code, 'LOCKED');
});
