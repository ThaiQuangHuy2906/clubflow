import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../../src/app.js';
import { startHttpServer } from '../helpers/http.js';

test('GET on an unknown API route returns the documented 404 JSON error', async (t) => {
  const baseUrl = await startHttpServer(t, createApp());
  const response = await fetch(new URL('/api/no-such-route', baseUrl));

  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type') ?? '', /^application\/json(?:\s*;|$)/i);

  const body = await response.json();
  const message = body?.error?.message;
  assert.equal(typeof message, 'string');
  assert.ok(message.trim().length > 0);
  assert.deepEqual(body, { error: { code: 'NOT_FOUND', message, fields: {} } });
});
