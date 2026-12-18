#!/usr/bin/env node
/**
 * Zero-dependency loopback static server for the ClubFlow Web Presentation.
 * Useful when running two synchronized windows (Audience + ?presenter=1 Console)
 * over the same local origin (127.0.0.1:4190).
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 4190);
const HOST = '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);
  const rel = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+/, '');
  const resolved = path.resolve(DIST_DIR, rel);
  const relFromDist = path.relative(DIST_DIR, resolved);
  if (
    relFromDist.startsWith('..') ||
    path.isAbsolute(relFromDist) ||
    !fs.existsSync(resolved) ||
    !fs.statSync(resolved).isFile()
  ) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  const ext = path.extname(resolved).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(resolved).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log('ClubFlow Presentation Server running at:');
  console.log(`  Audience view:     http://${HOST}:${PORT}/`);
  console.log(`  Presenter console: http://${HOST}:${PORT}/?presenter=1`);
  console.log(`  Print/PDF view:    http://${HOST}:${PORT}/?print=1`);
  console.log('Press Ctrl+C to stop.');
});
