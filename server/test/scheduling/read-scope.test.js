import assert from 'node:assert/strict';
import test from 'node:test';
import { createSchedulingFixture } from './helpers.js';

const code = (reply) => [reply.status, reply.body.error?.code ?? null];

test('S4 checks interview assignment before validating detail query parameters', async (t) => {
  const { request } = await createSchedulingFixture(t, { stage: 'confirmed' });
  const path = '/api/interviews/IV-A01';
  const allowed = await request('int-content', 'GET', path);
  assert.equal(allowed.status, 200);
  assert.equal(allowed.body.id, 'IV-A01');
  assert.deepEqual(code(await request('int-comms', 'GET', path)), [403, 'FORBIDDEN']);

  const invalid = path + '?unexpected=1';
  const own = await request('int-content', 'GET', invalid);
  assert.deepEqual(code(own), [400, 'VALIDATION']);
  assert.ok(own.body.error.fields.unexpected);
  const other = await request('int-comms', 'GET', invalid);
  assert.deepEqual(code(other), [403, 'FORBIDDEN']);
  assert.deepEqual(other.body.error.fields, {});
});
