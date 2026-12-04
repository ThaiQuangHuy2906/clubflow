import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, realpath } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import test from 'node:test';
import { createSeedFixture } from '../helpers/seed-fixture.js';

const fixtures = JSON.parse(await readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'));
const cvBytes = await readFile(new URL('../../../mock/data/sample-cv.pdf', import.meta.url));
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');

async function readDemoState(pool, uploadDir) {
  const existence = await pool.query(
    `SELECT to_regclass('accounts') IS NOT NULL AS accounts,
            to_regclass('applications') IS NOT NULL AS applications`,
  );
  assert.deepEqual(
    existence.rows[0],
    { accounts: true, applications: true },
    'Seed must create the demo relations',
  );

  const { rows: accounts } = await pool.query(
    'SELECT id, email, role, password_hash FROM accounts ORDER BY id',
  );
  assert.equal(accounts.length, 5);
  for (const expected of fixtures.accounts) {
    const account = accounts.find((item) => item.id === expected.id);
    assert.ok(account, `Missing expected demo account ${expected.id}`);
    assert.equal(account.email, expected.email);
    assert.equal(account.role, expected.role);
    assert.ok(
      typeof account.password_hash === 'string' && account.password_hash.length > 32,
      'Expected a password hash',
    );
    assert.ok(account.password_hash !== expected.password, 'Demo password must be hashed');
  }

  const { rows: applications } = await pool.query(
    'SELECT id, campaign_id, applicant_id, position_id, private_note, cv_file_name, cv_storage_key FROM applications ORDER BY id',
  );
  assert.deepEqual(
    applications.map((item) => item.id),
    ['A01', 'A02', 'A03'],
  );
  assert.equal(applications[0].private_note, 'PA4 internal: verify the Content writing sample.');

  const fileDigests = [];
  for (const [index, application] of applications.entries()) {
    const expected = fixtures.applications[index];
    assert.equal(application.campaign_id, 'CF-2026-01');
    assert.equal(application.applicant_id, expected.applicantId);
    assert.equal(application.position_id, expected.positionId);
    assert.equal(application.cv_file_name, 'cv.pdf');
    assert.ok(application.cv_storage_key, 'Seed must store a private CV reference');
    const path = resolve(uploadDir, application.cv_storage_key);
    const fromRoot = relative(uploadDir, path);
    assert.ok(fromRoot && !isAbsolute(fromRoot) && fromRoot !== '..' && !fromRoot.startsWith('..' + sep));
    assert.equal(await realpath(path), path);
    const cvDigest = digest(await readFile(path));
    assert.equal(cvDigest, digest(cvBytes));
    fileDigests.push(cvDigest);
  }

  return {
    accounts: accounts.map(({ id, email, role }) => ({ id, email, role })),
    applications: applications.map(({ id, applicant_id, position_id, private_note }) => ({
      id,
      applicantId: applicant_id,
      positionId: position_id,
      privateNote: private_note,
    })),
    fileDigests,
  };
}

test('seed restores the five demo accounts and three applications with readable private CVs', async (t) => {
  const { pool, seed, uploadDir } = await createSeedFixture(t);
  await seed();
  const runtime = await pool.query('SELECT id FROM campaigns');
  assert.deepEqual(runtime.rows, [{ id: 'CF-2026-01' }]);

  const first = await readDemoState(pool, uploadDir);
  await seed();
  assert.deepEqual(await readDemoState(pool, uploadDir), first);
});

test('seed restores the business clock, creation eligibility and A04 counter', async (t) => {
  const { pool, seed } = await createSeedFixture(t);
  await seed();
  await pool.query(
    'UPDATE campaigns SET server_time = $1, can_begin = false, next_application_number = 99 WHERE id = $2',
    ['2026-11-22T08:00:00+07:00', 'CF-2026-01'],
  );
  await seed();

  const {
    rows: [campaign],
  } = await pool.query(
    'SELECT server_time, can_begin, next_application_number FROM campaigns WHERE id = $1',
    ['CF-2026-01'],
  );
  assert.equal(campaign.server_time.toISOString(), '2026-11-16T01:00:00.000Z');
  assert.equal(campaign.can_begin, true);
  assert.equal(
    campaign.next_application_number,
    4,
    'A03 is already seeded, so the next application must be A04',
  );
});
