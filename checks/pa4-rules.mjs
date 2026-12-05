import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const [rule, address = 'http://localhost:3001'] = process.argv.slice(2);
const base = new URL(address);
assert.equal(base.protocol, 'http:', 'Use a local marking server.');
assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(base.hostname), 'Use a local marking server.');
const { accounts, campaign } = JSON.parse(await readFile(new URL('../mock/data/seed.json', import.meta.url)));
const sample = await readFile(new URL('../mock/data/sample-cv.pdf', import.meta.url));
const tokens = new Map();
const applications = '/applications';
const schedule = '/schedule';
const demo = '/demo/steps';
const results = '/results';
const note = 'PA4 internal: verify the Content writing sample.';
const window = { date: '2026-11-24', start: '09:00', end: '12:00' };
const first = '2026-11-24_0900_0920';
const second = '2026-11-24_0920_0940';
const assessment = { feedback: 'Clear writing sample.' };

async function send(method, path, alias, body, headers = {}) {
  if (alias && !tokens.has(alias)) {
    const { email, password } = accounts.find((account) => account.alias === alias);
    const session = await expect('POST', '/auth/login', null, 200, { email, password });
    assert.ok(session.token, 'Expected a session for ' + alias);
    tokens.set(alias, session.token);
  }
  const json = body !== undefined && !(body instanceof FormData);
  return fetch(new URL('/api' + path, base), {
    method,
    headers: {
      ...(alias && { Authorization: 'Bearer ' + tokens.get(alias) }),
      ...(json && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: json ? JSON.stringify(body) : body,
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  });
}

async function expect(method, path, alias, status, body, code) {
  const reply = await send(method, path, alias, body);
  const type = reply.headers.get('content-type') ?? '';
  const value = type.startsWith('application/json') ? await reply.json() : await reply.text();
  assert.equal(reply.status, status, [method, path, alias, value.error?.code].join(' '));
  if (code) assert.equal(value.error.code, code);
  return value;
}

const exec = (method, path, status, body, code) => expect(method, path, 'exec', status, body, code);
const step = (action) => exec('POST', demo, 200, { action });
const screen = (id, status) => exec('PATCH', `${applications}/${id}/screening`, 200, { status });
const assignment = (applicationId, slotId, interviewerId, roomId) => ({
  applicationId,
  slotId,
  interviewerId,
  roomId,
});
const pair = () => [assignment('A01', first, 'I01', 'R-A'), assignment('A02', second, 'I02', 'R-B')];
const draft = (assignments, revision = 0) => exec('PUT', schedule, 200, { revision, window, assignments });
const preview = (assignments) =>
  exec('POST', schedule + '/draft', 200, { action: 'preview', revision: 0, window, assignments });
const confirm = (revision, status = 200, code) =>
  exec('POST', schedule + '/confirmation', status, { revision }, code);

async function confirmPair() {
  await screen('A01', 'Shortlisted');
  await screen('A02', 'Shortlisted');
  await screen('A03', 'Rejected');
  const saved = await draft(pair());
  await step('pastClose');
  assert.equal((await confirm(saved.revision)).state, 'Confirmed');
}

function submission(
  positionId,
  { words = 4, bytes = sample, filename = 'cv.pdf', type = 'application/pdf' } = {},
) {
  const form = new FormData();
  form.set('positionId', positionId);
  form.set('email', 'applicant@clubflow.test');
  form.set('phone', '0900000001');
  form.set('motivation', 'volunteer '.repeat(words).trim());
  for (const id of ['0900_0920', '0920_0940', '0940_1000']) {
    form.append('availabilityWindowIds', 'W-2026-11-24_' + id);
  }
  form.set('cv', new Blob([bytes], { type }), filename);
  return form;
}

async function checkPdf(id, alias, bytes) {
  const reply = await send('GET', `${applications}/${id}/cv`, alias);
  assert.equal(reply.status, 200);
  assert.equal(reply.headers.get('content-type'), 'application/pdf');
  assert.equal(reply.headers.get('content-disposition'), 'attachment; filename="cv.pdf"');
  assert.ok(
    Buffer.from(await reply.arrayBuffer()).equals(bytes),
    `The downloaded ${id} CV must be byte-exact.`,
  );
}

const checks = {
  async R1() {
    const path = '/campaign/publication';
    const complete = { ...campaign, name: 'Autumn recruitment publication' };
    const missingQuota = structuredClone(complete);
    missingQuota.departments[0].positions[0].quota = null;
    const publicBefore = await expect('GET', '/campaign', null, 200);
    const draftBefore = await exec('PUT', '/campaign/draft', 200, missingQuota);
    assert.equal(draftBefore.draft.departments[0].positions[0].quota, null);
    for (const [body, field] of [
      [{ ...complete, name: undefined }, 'name'],
      [{ ...complete, closesAt: '2026-11-14T23:59:00+07:00' }, 'closesAt'],
      [missingQuota, 'departments.media.positions.content.quota'],
    ]) {
      assert.ok((await exec('POST', path, 400, body, 'VALIDATION')).error.fields[field]);
      assert.deepEqual(await exec('GET', '/campaign/draft', 200), draftBefore);
      assert.deepEqual(await expect('GET', '/campaign', null, 200), publicBefore);
    }
    assert.equal((await exec('POST', path, 200, complete)).published, true);
    assert.equal((await expect('GET', '/campaign', null, 200)).campaign.name, complete.name);
  },
  async R2() {
    const invalid = await expect(
      'POST',
      applications,
      'studentA',
      400,
      submission('events', { words: 301 }),
      'VALIDATION',
    );
    assert.ok(invalid.error.fields.motivation);
    assert.deepEqual(
      await expect('POST', applications, 'studentA', 201, submission('events', { words: 300 })),
      {
        id: 'A04',
        created: true,
      },
    );
    await step('pastClose');
    await expect('POST', applications, 'studentB', 409, submission('events'), 'APPLICATIONS_CLOSED');
  },
  async R3() {
    const duplicate = await expect(
      'POST',
      applications,
      'studentA',
      409,
      submission('content'),
      'DUPLICATE_APPLICATION',
    );
    assert.equal(duplicate.error.fields.applicationId, 'A01');
    const replies = await Promise.all(
      [0, 1].map(() => send('POST', applications, 'studentA', submission('events'))),
    );
    const [created, conflict] = replies.sort((a, b) => a.status - b.status);
    assert.deepEqual([created.status, conflict.status], [201, 409]);
    assert.deepEqual(await created.json(), { id: 'A04', created: true });
    const { error } = await conflict.json();
    assert.equal(error.code, 'DUPLICATE_APPLICATION');
    assert.equal(error.fields.applicationId, 'A04');
  },
  async R4() {
    const other = await exec('GET', applications + '/A02', 200);
    const detail = await screen('A01', 'Shortlisted');
    const owner = () => expect('GET', applications + '/A01', 'studentA', 200);
    assert.equal((await owner()).status, 'Submitted');
    assert.deepEqual(await exec('GET', applications + '/A02', 200), other);
    const publish = applications + '/A01/screening/publication';
    await exec('POST', publish, 409, { revision: detail.revision - 1 }, 'STALE_REVISION');
    assert.equal((await owner()).status, 'Submitted');
    await exec('POST', publish, 200, { revision: detail.revision });
    assert.equal((await owner()).status, 'Shortlisted');
    assert.ok(!JSON.stringify(await owner()).includes(note));
  },
  async R5() {
    for (const id of ['A01', 'A02', 'A03']) await screen(id, 'Shortlisted');
    const before = await exec('GET', schedule, 200);
    const generated = await exec('POST', schedule + '/draft', 200, {
      action: 'generate',
      revision: 0,
      window,
    });
    const used = ({ applicationId, slotId, interviewerId, roomId }) => [
      applicationId,
      slotId,
      interviewerId,
      roomId,
    ];
    assert.deepEqual(generated.rows.map(used), [
      ['A01', first, 'I02', 'R-B'],
      ['A02', second, 'I01', 'R-A'],
      ['A03', first, 'I01', 'R-A'],
    ]);
    assert.deepEqual(await exec('GET', schedule, 200), before);
  },
  async R6() {
    await screen('A01', 'Shortlisted');
    await screen('A03', 'Shortlisted');
    const sharedA01 = assignment('A01', first, 'I01', 'R-A');
    async function conflict(id, selected, code, resourceId) {
      const evaluated = await preview([sharedA01, selected]);
      assert.deepEqual(
        evaluated.rows.map(({ status, issues }) => [status, issues]),
        [
          ['Conflict', [{ code, resourceId, applicationIds: ['A01', id] }]],
          ['Conflict', [{ code, resourceId, applicationIds: ['A01', id] }]],
        ],
      );
    }
    await conflict('A03', assignment('A03', first, 'I01', 'R-B'), 'INTERVIEWER_OVERLAP', 'I01');
    await conflict('A03', assignment('A03', first, 'I02', 'R-A'), 'ROOM_OVERLAP', 'R-A');
    assert.equal((await preview([sharedA01, assignment('A03', second, 'I01', 'R-A')])).counts.proposed, 2);
    await screen('A03', 'Rejected');
    await screen('A02', 'Shortlisted');
    const before = await exec('GET', schedule, 200);
    await conflict('A02', assignment('A02', first, 'I02', 'R-B'), 'APPLICANT_OVERLAP', 'U-A');
    assert.equal(before.state, 'None');
    assert.equal((await preview(pair())).counts.proposed, 2);
    assert.deepEqual(await exec('GET', schedule, 200), before);
    const saved = await draft(pair());
    assert.equal(saved.counts.proposed, 2);
    assert.deepEqual(await exec('GET', schedule, 200), saved);
  },
  async R7() {
    await screen('A01', 'Shortlisted');
    await screen('A02', 'Shortlisted');
    const crossed = pair();
    crossed[1].slotId = first;
    const conflicted = await draft(crossed);
    const refusal = await confirm(conflicted.revision, 409, 'CONFIRMATION_BLOCKED');
    assert.ok(refusal.error.fields.deadline);
    assert.ok(refusal.error.fields['applications.A03.status']);
    for (const id of ['A01', 'A02']) {
      assert.match(refusal.error.fields['assignments.' + id], /A01.*A02/);
    }
    assert.deepEqual(await exec('GET', schedule, 200), conflicted);
    await screen('A03', 'Rejected');
    await step('pastClose');
    const incomplete = await draft([crossed[0], assignment('A02', null, null, null)], conflicted.revision);
    const unassigned = await confirm(incomplete.revision, 409, 'CONFIRMATION_BLOCKED');
    assert.deepEqual(Object.keys(unassigned.error.fields), ['assignments.A02']);
    const repaired = await draft(pair(), incomplete.revision);
    const confirmed = await confirm(repaired.revision);
    assert.deepEqual(
      confirmed.rows.map(({ status }) => status),
      ['Confirmed', 'Confirmed'],
    );
    assert.equal((await expect('GET', '/interviews/IV-A01', 'int-content', 200)).id, 'IV-A01');
    await confirm(confirmed.revision, 409, 'LOCKED');
    await exec('PUT', '/campaign/draft', 409, campaign, 'LOCKED');
    await exec('POST', '/campaign/publication', 409, campaign, 'LOCKED');
    await exec('PUT', '/campaign/setup', 409, (await exec('GET', '/campaign/setup', 200)).settings, 'LOCKED');
    await expect('POST', applications, 'studentA', 409, submission('events'), 'LOCKED');
    await exec('PATCH', applications + '/A01/screening', 409, { status: 'Rejected' }, 'LOCKED');
    await exec('PUT', schedule, 409, { window, assignments: pair(), revision: confirmed.revision }, 'LOCKED');
  },
  async R8() {
    await confirmPair();
    await step('pastInterviews');
    const path = '/interviews/IV-A01/assessment';
    assert.equal(
      (await expect('POST', path, 'int-content', 201, assessment)).assessment.feedback,
      assessment.feedback,
    );
    await expect('POST', path, 'int-content', 409, assessment);
    await exec('PUT', applications + '/A01/result', 200, { decision: 'Pass' });
    await exec('PUT', applications + '/A02/result', 200, { caseStatus: 'Attended', decision: 'Fail' });
    const notices = (alias) => expect('GET', '/notifications', alias, 200);
    assert.equal((await notices('studentA')).total, 0);
    const { revision } = await exec('GET', results, 200);
    const release = () => exec('POST', results + '/publication', 200, { revision });
    const [one, two] = await Promise.all([release(), release()]);
    assert.ok(one.publishedAt);
    assert.deepEqual(one, two);
    assert.deepEqual(
      (await notices('studentA')).items.map(({ applicationId, result }) => [applicationId, result]),
      [
        ['A01', 'Pass'],
        ['A02', 'Fail'],
      ],
    );
    assert.equal((await notices('studentB')).total, 0);
  },
  async S1() {
    const { password } = accounts.find(({ alias }) => alias === 'exec');
    await expect(
      'POST',
      '/auth/login',
      null,
      401,
      { email: "unknown'address@clubflow.test", password },
      'UNAUTHENTICATED',
    );
    const list = await exec('GET', applications + '?q=Content', 200);
    const csv = await exec('GET', applications + '/export?q=Content', 200);
    assert.deepEqual(
      list.items.map(({ id }) => id),
      ['A01', 'A03'],
    );
    assert.match(csv, /\r\nA01,/);
    assert.match(csv, /\r\nA03,/);
    for (const term of ["'", '%']) {
      const query = '?' + new URLSearchParams({ q: term });
      assert.equal((await exec('GET', applications + query, 200)).total, 0);
      assert.equal(
        (await exec('GET', applications + '/export' + query, 200)).trimEnd().split('\n').length,
        1,
      );
    }
    await exec('GET', applications + '?sort=unsupported', 400, undefined, 'VALIDATION');
    assert.deepEqual(await exec('GET', applications + '?q=Content', 200), list);
  },
  async S2() {
    const git = (...args) =>
      execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
    const paths = git('-c', 'core.quotePath=false', 'log', '--all', '--format=', '--name-only');
    const environments = new Set(
      paths
        .split(/\r?\n/)
        .filter((path) => /(?:^|\/)\.env(?:\.[^/]+)?$/.test(path) && !path.endsWith('.env.example')),
    );
    assert.equal(environments.size, 0, 'Check for committed live environment files.');
    const patterns =
      '^[[:space:]]*JWT_SECRET[[:space:]]*=[[:space:]]*[a-zA-Z0-9_+/=-]{24,}[[:space:]]*$|-----BEGIN (RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{40,}|(AKIA|ASIA)[A-Z0-9]{16}';
    const matches = git('log', '--all', '--format=%h', '-G', patterns);
    assert.equal(matches, '', 'Review history matches for recognizable signing keys or service credentials.');
    const env = { ...process.env, PORT: '0' };
    delete env.JWT_SECRET;
    const missing = spawnSync(process.execPath, ['src/index.js'], {
      cwd: fileURLToPath(new URL('../server/', import.meta.url)),
      env,
      encoding: 'utf8',
      timeout: 10_000,
    });
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /JWT_SECRET must be set and nonblank/);
    assert.doesNotMatch(missing.stdout, /API listening/);
  },
  async S3() {
    const action = { action: 'pastClose' };
    const control = await send('POST', demo, 'exec', action, { Origin: base.origin });
    assert.equal(control.status, 200);
    assert.equal((await control.json()).serverTime, '2026-11-21T00:00:00+07:00');
    const Origin = 'https://clubflow-check.example';
    const foreign = await send('POST', demo, 'exec', action, { Origin });
    const preflight = await send('OPTIONS', demo, null, undefined, {
      Origin,
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'authorization,content-type',
    });
    for (const reply of [foreign, preflight]) {
      assert.equal(reply.headers.get('access-control-allow-origin'), null);
      assert.equal(reply.headers.get('access-control-allow-credentials'), null);
      await reply.arrayBuffer();
    }
  },
  async S4() {
    const path = applications + '/A01';
    const interview = '/interviews/IV-A01';
    assert.equal((await exec('GET', path, 200)).privateNote, note);
    async function privacy() {
      for (const resource of [path, path + '/cv']) {
        await expect('GET', resource, 'studentB', 403, undefined, 'FORBIDDEN');
      }
      await expect('GET', path + '/cv', 'int-comms', 403, undefined, 'FORBIDDEN');
      await expect('GET', path + '/cv', null, 401, undefined, 'UNAUTHENTICATED');
      const owner = await expect('GET', path, 'studentA', 200);
      assert.ok(!JSON.stringify(owner).includes(note));
    }
    await privacy();
    await expect('GET', path + '/cv', 'int-content', 403, undefined, 'FORBIDDEN');
    await confirmPair();
    await privacy();
    await checkPdf('A01', 'int-content', sample);
    await expect('GET', interview, 'int-comms', 403, undefined, 'FORBIDDEN');
    await expect('POST', interview + '/assessment', 'int-comms', 403, assessment, 'FORBIDDEN');
    await step('pastInterviews');
    await expect('POST', interview + '/assessment', 'int-content', 201, assessment);
    await privacy();
    assert.ok(!JSON.stringify(await expect('GET', interview, 'int-content', 200)).includes(note));
  },
  async S5() {
    const exact = Buffer.alloc(5_242_880, 0x20);
    sample.copy(exact);
    const before = await exec('GET', applications, 200);
    for (const bytes of [Buffer.from('<html>invalid PDF</html>'), Buffer.concat([exact, Buffer.from(' ')])]) {
      const invalid = await expect(
        'POST',
        applications,
        'studentA',
        400,
        submission('events', { bytes }),
        'VALIDATION',
      );
      assert.ok(invalid.error.fields.cv);
      assert.deepEqual(await exec('GET', applications, 200), before);
    }
    const body = submission('events', { bytes: exact, filename: 'sample.txt', type: 'text/plain' });
    const { id } = await expect('POST', applications, 'studentA', 201, body);
    assert.equal(id, 'A04');
    await checkPdf(id, 'studentA', exact);
    await checkPdf(id, 'exec', exact);
    await expect('GET', `${applications}/${id}/cv`, 'studentB', 403, undefined, 'FORBIDDEN');
  },
};

assert.ok(
  Object.hasOwn(checks, rule),
  'Usage: node checks/pa4-rules.mjs <R1–R8 or S1–S5> [http://localhost:3001]',
);
const baseline = await expect('GET', '/campaign', null, 200);
assert.equal(baseline.campaign?.id, 'CF-2026-01', 'Seed the marking server before each invocation.');
assert.equal(baseline.acceptingApplications, true, 'Start the exercise at the documented direct seed.');
await checks[rule]();
console.log(`${rule} PASS against the seeded Express API`);
