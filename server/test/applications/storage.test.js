import assert from 'node:assert/strict';
import { Blob } from 'node:buffer';
import { randomUUID } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

const { FormData } = globalThis;

test('R3/S5 preserves committed CVs and reconciles an interrupted upload before creating a new application', async (t) => {
  const { baseUrl, login, pool, uploadDir } = await createAppFixture(t);
  const [owner, executive, other] = await Promise.all(['studentA', 'exec', 'studentB'].map(login));
  const offered = ['W-2026-11-24_0900_0920', 'W-2026-11-24_0920_0940', 'W-2026-11-24_0940_1000'];
  const original = await readFile(new URL('../../../mock/data/sample-cv.pdf', import.meta.url));
  const pdf = Buffer.alloc(5_242_880, 0x20);
  original.copy(pdf);
  const oversized = Buffer.concat([pdf, Buffer.from(' ')]);
  const root = '/api/applications';

  async function snapshot() {
    const { rows } = await pool.query('SELECT id, cv_storage_key FROM applications ORDER BY id');
    const campaign = await pool.query(
      'SELECT next_application_number, availability_locked, can_begin FROM campaigns',
    );
    return { rows, campaign: campaign.rows, files: (await readdir(uploadDir)).sort() };
  }

  async function submit(positionId, bytes, windows = offered, metadata = ['cv.pdf', 'application/pdf']) {
    const body = new FormData();
    body.set('positionId', positionId);
    body.set('email', 'alternate@clubflow.test');
    body.set('phone', '0900000001');
    body.set('motivation', 'I want to volunteer.');
    for (const id of windows) body.append('availabilityWindowIds', id);
    body.set('cv', new Blob([bytes], { type: metadata[1] }), metadata[0]);
    const response = await fetch(new URL(root, baseUrl), {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + owner.token },
      body,
      signal: AbortSignal.timeout(10_000),
    });
    return { status: response.status, body: await response.json() };
  }

  const before = await snapshot();
  const duplicate = await submit('content', original);
  assert.equal(duplicate.status, 409);
  assert.equal(duplicate.body.error.code, 'DUPLICATE_APPLICATION');
  assert.equal(duplicate.body.error.fields.applicationId, 'A01');
  assert.deepEqual(await snapshot(), before);
  for (const [bytes, windows, field] of [
    [oversized, offered, 'cv'],
    [Buffer.from('<html>invalid CV</html>'), offered, 'cv'],
    [original, offered.slice(0, 2), 'availabilityWindowIds'],
    [original, [offered[0], offered[1], offered[1]], 'availabilityWindowIds'],
    [original, [offered[0], offered[1], 'not-offered'], 'availabilityWindowIds'],
  ]) {
    const invalid = await submit('events', bytes, windows);
    assert.equal(invalid.status, 400);
    assert.equal(invalid.body.error.code, 'VALIDATION');
    assert.ok(invalid.body.error.fields[field]);
    assert.deepEqual(await snapshot(), before);
  }

  const interrupted = randomUUID() + '.pdf';
  await writeFile(join(uploadDir, interrupted), original, { flag: 'wx' });
  const send = () => submit('events', pdf, offered, ['../../index.js', 'application/octet-stream']);
  const [created, concurrent] = (await Promise.all([send(), send()])).sort((a, b) => a.status - b.status);
  assert.deepEqual(created, { status: 201, body: { id: 'A04', created: true } });
  assert.equal(concurrent.status, 409);
  assert.equal(concurrent.body.error.fields.applicationId, 'A04');
  const after = await snapshot();
  t.diagnostic(`Generated file from interrupted upload remains: ${after.files.includes(interrupted)}`);
  assert.ok(!after.files.includes(interrupted));
  assert.deepEqual(after.rows.slice(0, 3), before.rows);
  const key = after.rows[3].cv_storage_key;
  assert.match(key, /^[\da-f-]{36}\.pdf$/);
  assert.deepEqual(after.files, [...before.files, key].sort());
  for (const user of [owner, executive, other]) {
    const response = await fetch(new URL(root + '/A04/cv', baseUrl), {
      headers: { Authorization: 'Bearer ' + user.token },
      signal: AbortSignal.timeout(5_000),
    });
    if (user === other) {
      assert.equal(response.status, 403);
      await response.json();
    } else {
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('content-type'), 'application/pdf');
      assert.deepEqual(Buffer.from(await response.arrayBuffer()), pdf);
    }
  }
});
