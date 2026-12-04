import { createServer } from 'node:http';
import pg from 'pg';
import { createApp } from './app.js';
import { readConfig } from './config.js';

const config = readConfig();
const pool = new pg.Pool({ connectionString: config.databaseUrl, connectionTimeoutMillis: 5_000 });
pool.on('error', () => console.error('An idle PostgreSQL connection failed.'));
const server = createServer(createApp({ config, pool }));
server.listen(config.port, '0.0.0.0', () => {
  const listener = server.address();
  console.log(`ClubFlow API listening on ${listener.address}:${listener.port}`);
});
