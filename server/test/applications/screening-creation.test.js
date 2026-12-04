import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

test('R4 a committed screening write prevents demo creation and preserves the application and CV', async (t) => {
  const { baseUrl, login } = await createAppFixture(t);
  const [exec, owner] = await Promise.all(['exec', 'studentA'].map(login));
  const cvPath = '/api/applications/A01/cv';
  const screening = '/api/applications/A01/screening';

  function send(path, method = 'GET', body, session = exec) {
    return fetch(new URL(path, baseUrl), {
      method,
      headers: {
        Authorization: 'Bearer ' + session.token,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(5_000),
    });
  }

  const cvBefore = await send(cvPath, 'GET', undefined, owner);
  assert.equal(cvBefore.status, 200);
  const cvBytes = Buffer.from(await cvBefore.arrayBuffer());
  assert.equal((await (await send('/api/campaign/draft')).json()).demo.canBegin, true);

  const control = await send(screening, 'PATCH', { status: 'Unknown' });
  assert.equal(control.status, 400);
  assert.equal((await (await send('/api/campaign/draft')).json()).demo.canBegin, true);

  const saved = await send(screening, 'PATCH', { status: 'Shortlisted' });
  assert.equal(saved.status, 200);
  const accepted = await saved.json();
  assert.equal(accepted.status, 'Shortlisted');
  assert.equal(accepted.revision, 1);

  const denied = await send('/api/demo/steps', 'POST', { action: 'beginCreation' });
  assert.equal(denied.status, 409);
  assert.equal((await denied.json()).error.code, 'CREATION_UNAVAILABLE');
  assert.deepEqual(await (await send('/api/applications/A01')).json(), accepted);
  assert.equal((await (await send('/api/campaign/draft')).json()).demo.canBegin, false);

  const cvAfter = await send(cvPath, 'GET', undefined, owner);
  assert.equal(cvAfter.status, 200);
  assert.deepEqual(Buffer.from(await cvAfter.arrayBuffer()), cvBytes);
});
