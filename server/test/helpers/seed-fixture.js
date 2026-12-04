import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdir, mkdtemp, realpath, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import pg from 'pg';
import { readConfig } from '../../src/config.js';

const run = promisify(execFile);
const serverDirectory = fileURLToPath(new URL('../../', import.meta.url));
const uploadRoot = resolve(serverDirectory, 'uploads');

export async function createSeedFixture(t) {
  const { databaseUrl } = readConfig();
  const admin = new pg.Client({ connectionString: databaseUrl, connectionTimeoutMillis: 5000 });
  const schema = 'pa4_seed_' + randomBytes(8).toString('hex');
  let schemaOid;
  let pool;

  t.after(async () => {
    try {
      await pool?.end();
      if (schemaOid !== undefined) {
        const result = await admin.query('SELECT oid FROM pg_namespace WHERE nspname = $1', [schema]);
        assert.equal(result.rows[0]?.oid, schemaOid, 'Expected the test-owned schema before cleanup');
        await admin.query(`DROP SCHEMA ${schema} CASCADE`);
      }
    } finally {
      await admin.end();
    }
  });

  await admin.connect();
  const version = await admin.query("SELECT current_setting('server_version_num')::integer AS version");
  assert.equal(Math.floor(version.rows[0].version / 10000), 17);
  await admin.query(`CREATE SCHEMA ${schema}`);
  const result = await admin.query('SELECT oid FROM pg_namespace WHERE nspname = $1', [schema]);
  schemaOid = result.rows[0].oid;

  const scopedUrl = new URL(databaseUrl);
  const options = scopedUrl.searchParams.get('options');
  scopedUrl.searchParams.set('options', [options, '-c search_path=' + schema].filter(Boolean).join(' '));
  pool = new pg.Pool({ connectionString: scopedUrl.href, connectionTimeoutMillis: 5000 });
  const target = await pool.query('SELECT current_schema() AS schema');
  assert.equal(target.rows[0].schema, schema);

  await mkdir(uploadRoot, { recursive: true });
  assert.equal(await realpath(uploadRoot), uploadRoot);
  const uploadDir = await mkdtemp(join(uploadRoot, 'pa4-seed-'));
  t.after(async () => {
    const actualDirectory = await realpath(uploadDir);
    assert.equal(actualDirectory, uploadDir);
    assert.equal(dirname(actualDirectory), uploadRoot);
    await rm(actualDirectory, { recursive: true });
  });

  return {
    databaseUrl: scopedUrl.href,
    pool,
    uploadDir,
    async seed() {
      await run(process.execPath, ['src/db/seed.js'], {
        cwd: serverDirectory,
        env: {
          ...(process.env.SystemRoot ? { SystemRoot: process.env.SystemRoot } : {}),
          DATABASE_URL: scopedUrl.href,
          JWT_SECRET: randomBytes(32).toString('hex'),
          PORT: '0',
          UPLOAD_DIR: uploadDir,
          APP_TODAY: '2026-11-16T08:00:00+07:00',
          DEMO_ENABLED: 'true',
        },
        timeout: 30_000,
        windowsHide: true,
      });
    },
  };
}
