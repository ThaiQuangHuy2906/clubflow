import { isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDirectory = fileURLToPath(new URL('../', import.meta.url));
const sourceDirectory = resolve(serverDirectory, 'src');

function requireJwtSecret(value) {
  if (!value?.trim()) {
    throw new Error('JWT_SECRET must be set and nonblank.');
  }
  return value;
}

function readPort(value = '3001') {
  const port = Number(value);
  if (!/^\d+$/.test(value) || !Number.isInteger(port) || port > 65535) {
    throw new Error('PORT must be an integer from 0 to 65535.');
  }
  return port;
}

function readDatabaseUrl(value) {
  const parsed = URL.parse(value ?? '');
  if (
    !parsed ||
    !/^postgres(?:ql)?:\/\//i.test(value) ||
    !(parsed.hostname || parsed.searchParams.get('host')) ||
    parsed.pathname.length <= 1
  ) {
    throw new Error('DATABASE_URL must be a PostgreSQL URI with a host and database name.');
  }
  return value;
}

function readUploadDir(value = './uploads') {
  if (!value.trim() || value.includes('\0')) {
    throw new Error('UPLOAD_DIR must name a directory.');
  }
  const directory = resolve(serverDirectory, value);
  const fromSource = relative(sourceDirectory, directory);
  if (fromSource !== '..' && !fromSource.startsWith('..' + sep) && !isAbsolute(fromSource)) {
    throw new Error('UPLOAD_DIR must be outside server/src.');
  }
  return directory;
}

function readAppToday(value = '2026-11-16T08:00:00+07:00') {
  const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const instant = isDateOnly ? value + 'T00:00:00+07:00' : value;
  const isoInstant = /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
  const day = instant.slice(0, 10);
  const utcMidnight = new Date(day + 'T00:00:00Z').toJSON();
  if (
    !isoInstant.test(instant) ||
    !Number.isFinite(Date.parse(instant)) ||
    utcMidnight?.slice(0, 10) !== day
  ) {
    throw new Error('APP_TODAY must be an ISO date or timestamp with an explicit UTC offset.');
  }
  return instant;
}

function readDemoEnabled(value = 'false') {
  if (value !== 'true' && value !== 'false') {
    throw new Error('DEMO_ENABLED must be true or false.');
  }
  return value === 'true';
}

export function readConfig() {
  const env = process.env;
  return {
    jwtSecret: requireJwtSecret(env.JWT_SECRET),
    port: readPort(env.PORT),
    databaseUrl: readDatabaseUrl(env.DATABASE_URL),
    uploadDir: readUploadDir(env.UPLOAD_DIR),
    appToday: readAppToday(env.APP_TODAY),
    demoEnabled: readDemoEnabled(env.DEMO_ENABLED),
  };
}
