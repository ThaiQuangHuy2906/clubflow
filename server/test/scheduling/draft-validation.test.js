import assert from 'node:assert/strict';
import test from 'node:test';
import { createSchedulingFixture, fullWindow } from './helpers.js';

test('R5/R6 draft and save report malformed required fields before draft prerequisites', async (t) => {
  const { request } = await createSchedulingFixture(t);
  const exec = (method, path, body) => request('exec', method, '/api' + path, body);
  const operations = [
    ['POST', '/schedule/draft', { action: 'generate', window: fullWindow }],
    ['POST', '/schedule/draft', { action: 'preview', window: fullWindow, assignments: [] }],
    ['PUT', '/schedule', { window: fullWindow, assignments: [] }],
  ];
  const summary = ({ status, body }) => [status, body.error?.code, Object.keys(body.error.fields).sort()];
  const replies = [];

  for (const prerequisite of ['NO_SHORTLIST', 'SETUP_REQUIRED']) {
    if (prerequisite === 'SETUP_REQUIRED') {
      assert.equal((await exec('POST', '/demo/steps', { action: 'beginCreation' })).status, 200);
    }
    const before = await exec('GET', '/schedule');
    assert.equal(before.status, 200);
    for (const [method, path, body] of operations) {
      assert.deepEqual(summary(await exec(method, path, { ...body, revision: 0 })), [409, prerequisite, []]);
      replies.push(summary(await exec(method, path, body)));
      replies.push(summary(await exec(method, path, { ...body, window: { date: '2026-02-30' } })));
    }
    assert.deepEqual(await exec('GET', '/schedule'), before);
  }

  assert.deepEqual(
    replies,
    Array.from({ length: 6 }, () => [
      [400, 'VALIDATION', ['revision']],
      [400, 'VALIDATION', ['revision', 'window.date', 'window.end', 'window.start']],
    ]).flat(),
  );
});
