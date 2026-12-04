import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const { packages } = JSON.parse(await readFile(new URL('../server/package-lock.json', import.meta.url), 'utf8'));
const entries = Object.entries(packages).filter(([location]) => location !== '');
assert.ok(entries.length, 'Expected locked server packages');
for (const [location, entry] of entries) {
  assert.ok(entry.resolved?.startsWith('https://registry.npmjs.org/'), location + ' must use the npm registry');
  assert.ok(entry.integrity?.startsWith('sha512-'), location + ' must be integrity-pinned');
  assert.ok(!entry.hasInstallScript, location + ' advertises an install script');
}
console.log('Verified ' + entries.length + ' packages in the server lockfile.');
