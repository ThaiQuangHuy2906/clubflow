import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

test('R4 trims screening text before checking Unicode length and persisting the fields', async (t) => {
  const { baseUrl, login } = await createAppFixture(t);
  const { token } = await login('exec');
  const detail = new URL('/api/applications/A01', baseUrl);
  const headers = { Authorization: 'Bearer ' + token };
  const read = () => fetch(detail, { headers, signal: AbortSignal.timeout(5_000) });
  const write = (body) =>
    fetch(new URL(detail.href + '/screening'), {
      method: 'PATCH',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5_000),
    });

  const control = await read();
  assert.equal(control.status, 200);
  assert.equal((await control.json()).id, 'A01');

  const text = '🙂'.repeat(2_000);
  const accepted = await write({ status: 'Rejected', privateNote: ' ' + text, applicantReason: text + '\n' });
  assert.equal(accepted.status, 200);
  const saved = await accepted.json();
  assert.equal(saved.privateNote, text);
  assert.equal(saved.applicantReason, text);

  const refused = await write({ privateNote: text + 'a', applicantReason: '\u0085\t' });
  assert.equal(refused.status, 400);
  assert.deepEqual(Object.keys((await refused.json()).error.fields).sort(), [
    'applicantReason',
    'privateNote',
  ]);
  assert.deepEqual(await (await read()).json(), saved);

  const cleared = await write({ privateNote: '\u0085\t' });
  assert.equal(cleared.status, 200);
  const result = await cleared.json();
  assert.equal(result.privateNote, '');
  assert.equal(result.applicantReason, text);
  assert.equal(result.revision, saved.revision);
});
