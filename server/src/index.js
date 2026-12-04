import { createServer } from 'node:http';
import { createApp } from './app.js';
import { readPort } from './config.js';

const server = createServer(createApp());
server.listen(readPort(), '0.0.0.0', () => {
  const { address, port } = server.address();
  console.log(`ClubFlow API listening on ${address}:${port}`);
});
