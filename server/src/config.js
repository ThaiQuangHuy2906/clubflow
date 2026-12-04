export function requireJwtSecret() {
  if (!process.env.JWT_SECRET?.trim()) {
    throw new Error('JWT_SECRET must be set and nonblank.');
  }
}

export function readPort() {
  const value = process.env.PORT ?? '3001';
  const port = Number(value);
  if (!/^\d+$/.test(value) || !Number.isInteger(port) || port > 65535) {
    throw new Error('PORT must be an integer from 0 to 65535.');
  }
  return port;
}
