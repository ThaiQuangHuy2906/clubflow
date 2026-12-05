import assert from 'node:assert/strict';
import test from 'node:test';
import { createSchedulingFixture } from './helpers.js';

test('R5 setup distinguishes a zero-length offered interval from a valid change after availability freezes', async (t) => {
  const { request } = await createSchedulingFixture(t);
  const path = '/api/campaign/setup';
  const before = await request('exec', 'GET', path);
  assert.equal(before.status, 200);
  assert.equal(before.body.availabilityLocked, true);

  const unchanged = await request('exec', 'PUT', path, before.body.settings);
  assert.equal(unchanged.status, 200);
  assert.deepEqual(unchanged.body, before.body);

  const input = structuredClone(before.body.settings);
  input.availabilityWindows[0].end = '09:15';
  const blocked = await request('exec', 'PUT', path, input);
  assert.deepEqual(
    [blocked.status, blocked.body.error.code, Object.keys(blocked.body.error.fields)],
    [409, 'AVAILABILITY_LOCKED', ['availabilityWindows']],
  );

  const first = input.availabilityWindows[0];
  first.end = first.start;
  const invalid = await request('exec', 'PUT', path, input);
  assert.deepEqual(await request('exec', 'GET', path), before);
  assert.deepEqual(
    [invalid.status, invalid.body.error.code, Object.keys(invalid.body.error.fields)],
    [400, 'VALIDATION', ['availabilityWindows.0.end']],
  );
});
