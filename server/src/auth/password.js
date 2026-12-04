import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const deriveKey = promisify(scrypt);
const dummySalt = Buffer.alloc(16);
const dummyKey = Buffer.alloc(64);

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await deriveKey(password, salt, 64);
  return 'scrypt:' + salt.toString('hex') + ':' + key.toString('hex');
}

export async function verifyPassword(password, hash) {
  const parts = /^scrypt:([0-9a-f]{32}):([0-9a-f]{128})$/.exec(hash ?? '');
  const salt = parts ? Buffer.from(parts[1], 'hex') : dummySalt;
  const expected = parts ? Buffer.from(parts[2], 'hex') : dummyKey;
  // A missing account still performs the password derivation and comparison.
  const actual = await deriveKey(password, salt, expected.length);
  const matches = timingSafeEqual(actual, expected);
  return parts !== null && matches;
}
