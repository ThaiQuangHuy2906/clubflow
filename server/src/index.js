import { createServer } from 'node:http';
import { createApp } from './app.js';
import { readConfig } from './config.js';

const { port } = readConfig();
const server = createServer(createApp());
server.listen(port, '0.0.0.0', () => {
  const listener = server.address();
  console.log(`ClubFlow API listening on ${listener.address}:${listener.port}`);
});
