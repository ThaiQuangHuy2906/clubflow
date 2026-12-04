import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppFixture } from '../helpers/app-fixture.js';

test('S4 refuses cross-owner detail and CV requests before query validation', async (t) => {
  const { baseUrl, login } = await createAppFixture(t);
  const [owner, other] = await Promise.all(['studentA', 'studentB'].map(login));
  async function statuses(session, query) {
    return Promise.all(
      ['/api/applications/A01', '/api/applications/A01/cv'].map(async (path) => {
        const response = await fetch(new URL(path + query, baseUrl), {
          headers: { Authorization: 'Bearer ' + session.token },
          signal: AbortSignal.timeout(5_000),
        });
        await response.arrayBuffer();
        return response.status;
      }),
    );
  }
  assert.deepEqual(await statuses(owner, ''), [200, 200]);
  assert.deepEqual(await statuses(owner, '?extra=true'), [400, 400]);
  const crossOwner = await statuses(other, '?extra=true');
  t.diagnostic('Cross-owner detail and CV with unsupported query: ' + crossOwner.join(', '));
  assert.deepEqual(crossOwner, [403, 403]);
});
