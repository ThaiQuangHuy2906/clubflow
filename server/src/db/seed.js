import { randomUUID } from 'node:crypto';
import { mkdir, open, readFile, realpath, rm } from 'node:fs/promises';
import { isAbsolute, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { hashPassword } from '../auth/password.js';
import { readConfig } from '../config.js';
import { replaceDemoRecords } from './seed-records.js';
import { withTransaction } from './transaction.js';

const checkout = fileURLToPath(new URL('../../../', import.meta.url));
const seedKeyPattern = /^seed-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\.pdf$/;

async function prepareUploadDirectory(directory) {
  const fromClient = relative(join(checkout, 'client'), directory);
  if (!isAbsolute(fromClient) && fromClient !== '..' && !fromClient.startsWith('..' + sep)) {
    throw new Error('UPLOAD_DIR must be outside the frontend tree.');
  }
  await mkdir(directory, { recursive: true, mode: 0o700 });
  if (relative(directory, await realpath(directory)) !== '') {
    throw new Error('UPLOAD_DIR must be a physical directory.');
  }
}

async function removeSeedFiles(directory, keys) {
  const seedKeys = keys.filter((key) => seedKeyPattern.test(key));
  await Promise.all(seedKeys.map((key) => rm(join(directory, key), { force: true })));
}

async function seedDemo(pool, { appToday, uploadDir }) {
  const [schema, fixture, cv] = await Promise.all([
    readFile(new URL('./schema.sql', import.meta.url), 'utf8'),
    readFile(new URL('../../../mock/data/seed.json', import.meta.url), 'utf8'),
    readFile(new URL('../../../mock/data/sample-cv.pdf', import.meta.url)),
  ]);
  if (cv.length > 5 * 1024 * 1024 || cv.subarray(0, 5).toString() !== '%PDF-') {
    throw new Error('The demo CV fixture is invalid.');
  }
  const seed = JSON.parse(fixture);
  seed.accounts = await Promise.all(
    seed.accounts.map(async ({ password, ...account }) => ({
      ...account,
      passwordHash: await hashPassword(password),
    })),
  );

  await prepareUploadDirectory(uploadDir);
  const newKeys = [];
  let readyToCommit = false;

  async function writeDemoCv() {
    const key = 'seed-' + randomUUID() + '.pdf';
    const file = await open(join(uploadDir, key), 'wx', 0o600);
    newKeys.push(key);
    try {
      await file.writeFile(cv);
      await file.sync();
    } finally {
      await file.close();
    }
    return { key, size: cv.length };
  }

  let previousKeys;
  try {
    previousKeys = await withTransaction(pool, async (client) => {
      // Serialize seed invocations that target the same schema.
      await client.query(
        "SELECT pg_advisory_xact_lock(hashtext('clubflow.seed'), hashtext(current_schema()))",
      );
      await client.query(schema);
      const retiredKeys = await replaceDemoRecords(client, seed, appToday, writeDemoCv);
      readyToCommit = true;
      return retiredKeys;
    });
  } catch (error) {
    // After a lost commit acknowledgement the new files may already be referenced.
    if (!readyToCommit) {
      await removeSeedFiles(uploadDir, newKeys).catch(() => {
        console.error('Could not remove uncommitted demo CVs.');
      });
    }
    throw error;
  }
  await removeSeedFiles(uploadDir, previousKeys);
}

const config = readConfig();
const pool = new pg.Pool({ connectionString: config.databaseUrl });

try {
  await seedDemo(pool, config);
  console.log('ClubFlow demo seed is ready.');
} catch (error) {
  const code = typeof error.code === 'string' && /^[A-Z0-9_]+$/.test(error.code) ? error.code : 'UNKNOWN';
  console.error('ClubFlow demo seed failed.', code);
  process.exitCode = 1;
} finally {
  await pool.end();
}
