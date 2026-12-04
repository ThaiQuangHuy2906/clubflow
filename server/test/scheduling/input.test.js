import assert from 'node:assert/strict';
import test from 'node:test';
import { createSchedulingFixture, fullWindow, readSchedulingState, seedSettings } from './helpers.js';

// An object whose toString is not callable cannot be compared with text or numbers.
const odd = { toString: 1 };
const code = (reply) => [reply.status, reply.body.error?.code ?? null];

test('R5 setup answers an object duration with its field error and saves nothing', async (t) => {
  const { request, pool } = await createSchedulingFixture(t);
  const control = await request('exec', 'PUT', '/api/campaign/setup', seedSettings());
  assert.deepEqual(code(control), [200, null]);

  const before = await readSchedulingState(pool);
  const reply = await request('exec', 'PUT', '/api/campaign/setup', {
    ...seedSettings(),
    durationMinutes: odd,
  });
  assert.deepEqual(code(reply), [400, 'VALIDATION']);
  assert.deepEqual(Object.keys(reply.body.error.fields), ['durationMinutes']);
  assert.deepEqual(await readSchedulingState(pool), before);
});

test('R6 draft answers an object window time with its field error and saves nothing', async (t) => {
  const { request, pool, screen } = await createSchedulingFixture(t);
  await screen({ A01: 'Shortlisted' });
  const generate = (window) =>
    request('exec', 'POST', '/api/schedule/draft', { action: 'generate', revision: 0, window });
  assert.deepEqual(code(await generate(fullWindow)), [200, null]);

  const before = await readSchedulingState(pool);
  for (const key of ['start', 'end']) {
    const reply = await generate({ ...fullWindow, [key]: odd });
    assert.deepEqual(code(reply), [400, 'VALIDATION'], key);
    assert.deepEqual(Object.keys(reply.body.error.fields), ['window.' + key]);
  }
  assert.deepEqual(await readSchedulingState(pool), before);
});
