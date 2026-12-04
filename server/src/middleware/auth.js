import jwt from 'jsonwebtoken';
import { ApiError } from './errors.js';

const selectAccount = 'SELECT id, role FROM accounts WHERE id = $1';

function unauthenticated() {
  return new ApiError(401, 'UNAUTHENTICATED', 'Sign in to continue.');
}

function verifiedSubject(authorization, secret) {
  const token = /^Bearer +(\S+)$/i.exec(authorization ?? '')?.[1];
  if (!token) throw unauthenticated();

  const now = Math.floor(Date.now() / 1000);
  let claims;
  try {
    claims = jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: now });
  } catch {
    throw unauthenticated();
  }
  if (
    typeof claims?.sub !== 'string' ||
    !claims.sub ||
    claims.sub.includes('\0') ||
    !Number.isSafeInteger(claims.iat) ||
    claims.iat > now ||
    !Number.isSafeInteger(claims.exp) ||
    claims.exp <= claims.iat ||
    claims.exp - claims.iat > 86_400
  ) {
    throw unauthenticated();
  }
  return claims.sub;
}

async function readUser(database, authorization, secret, lock = false) {
  const subject = verifiedSubject(authorization, secret);
  const statement = lock ? selectAccount + ' FOR SHARE' : selectAccount;
  const {
    rows: [user],
  } = await database.query(statement, [subject]);
  if (!user) throw unauthenticated();
  return user;
}

function checkRole(user, roles) {
  if (!user) throw unauthenticated();
  if (!roles.includes(user.role)) throw new ApiError(403, 'FORBIDDEN', 'Access denied.');
}

export function requireAuth({ pool, config }) {
  return async (request, _response, next) => {
    request.user = await readUser(pool, request.get('Authorization'), config.jwtSecret);
    next();
  };
}

export function requireRole(...roles) {
  return (request, _response, next) => {
    checkRole(request.user, roles);
    next();
  };
}

export async function requireCurrentRole(client, authorization, secret, ...roles) {
  const user = await readUser(client, authorization, secret, true);
  checkRole(user, roles);
}
