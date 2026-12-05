import assert from 'node:assert/strict';
import test from 'node:test';
import { createSchedulingFixture } from '../scheduling/helpers.js';

test('R4/R8 publication validates the required revision and unexpected fields together', async (t) => {
  const { request } = await createSchedulingFixture(t, { stage: 'past-interviews' });
  const exec = (method, path, body) => request('exec', method, '/api' + path, body);
  const screening = '/applications/A01';
  const paths = [
    [screening, screening + '/screening/publication'],
    ['/results', '/results/publication'],
  ];

  assert.equal(
    (await request('int-content', 'POST', '/api/interviews/IV-A01/assessment', { feedback: 'Good work.' }))
      .status,
    201,
  );
  assert.equal((await exec('PUT', screening + '/result', { decision: 'Pass' })).status, 200);
  assert.equal(
    (await exec('PUT', '/applications/A02/result', { caseStatus: 'Attended', decision: 'Fail' })).status,
    200,
  );

  const replies = [];
  for (const [read, publish] of paths) {
    const before = await exec('GET', read);
    assert.equal(before.status, 200);
    for (const body of [{}, { revision: 'invalid', unexpected: true }, []]) {
      const reply = await exec('POST', publish, body);
      replies.push([
        publish,
        reply.status,
        reply.body.error?.code,
        Object.keys(reply.body.error.fields).sort(),
      ]);
    }
    assert.deepEqual(await exec('GET', read), before);
    assert.equal((await exec('POST', publish, { revision: before.body.revision })).status, 200);
  }

  assert.deepEqual(
    replies,
    paths.flatMap(([, publish]) => [
      [publish, 400, 'VALIDATION', ['revision']],
      [publish, 400, 'VALIDATION', ['revision', 'unexpected']],
      [publish, 400, 'VALIDATION', ['body']],
    ]),
  );
});
