import { readFile } from 'node:fs/promises';
import pg from 'pg';
import { readConfig } from '../config.js';
import { withTransaction } from './transaction.js';

const config = readConfig();
const pool = new pg.Pool({ connectionString: config.databaseUrl });

try {
  const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf8');
  await withTransaction(pool, async (client) => {
    // Serialize seed invocations that target the same schema.
    await client.query("SELECT pg_advisory_xact_lock(hashtext('clubflow.seed'), hashtext(current_schema()))");
    await client.query(schema);
    await client.query(
      `INSERT INTO campaigns (id, server_time, can_begin, next_application_number)
       VALUES ($1, $2, true, 1)
       ON CONFLICT (id) DO UPDATE SET
         server_time = EXCLUDED.server_time,
         can_begin = EXCLUDED.can_begin,
         next_application_number = EXCLUDED.next_application_number`,
      ['CF-2026-01', config.appToday],
    );
  });
  console.log('Campaign runtime initialized.');
} catch (error) {
  const code = typeof error.code === 'string' && /^[A-Z0-9_]+$/.test(error.code) ? error.code : 'UNKNOWN';
  console.error('Campaign runtime initialization failed.', code);
  process.exitCode = 1;
} finally {
  await pool.end();
}
