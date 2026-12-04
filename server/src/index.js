import { createServer } from 'node:http';
import { createApp } from './app.js';
import { readPort, requireJwtSecret } from './config.js';

requireJwtSecret();
const server = createServer(createApp());
server.listen(readPort(), '0.0.0.0', () => {
  const { address, port } = server.address();
  console.log(`ClubFlow API listening on ${address}:${port}`);
});
