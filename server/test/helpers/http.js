import { once } from 'node:events';
import { createServer } from 'node:http';

export async function startHttpServer(t, app) {
  const server = createServer(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server[Symbol.asyncDispose]());
  return new URL(`http://127.0.0.1:${server.address().port}/`);
}
