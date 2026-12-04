import assert from 'node:assert/strict';
import test from 'node:test';
import express from 'express';
import { sendApiError } from '../../src/middleware/errors.js';
import { startHttpServer } from '../helpers/http.js';

test('S4 malformed path encoding returns field validation without exposing route internals', async (t) => {
  const app = express();
  app.get('/api/records/:id', (request, response) => response.json({ id: request.params.id }));
  app.use(sendApiError);
  const origin = await startHttpServer(t, app);
  const request = (path) => fetch(new URL(path, origin), { signal: AbortSignal.timeout(5_000) });

  const control = await request('/api/records/A01');
  assert.equal(control.status, 200);
  assert.deepEqual(await control.json(), { id: 'A01' });

  const invalid = await request('/api/records/%');
  assert.equal(invalid.status, 400);
  const { error } = await invalid.json();
  assert.equal(error.code, 'VALIDATION');
  assert.deepEqual(Object.keys(error.fields), ['path']);
  assert.equal(typeof error.fields.path, 'string');
});
