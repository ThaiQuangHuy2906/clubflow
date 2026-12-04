import { domainToASCII } from 'node:url';
import express from 'express';
import jwt from 'jsonwebtoken';
import { ApiError, validationError } from '../middleware/errors.js';
import { verifyPassword } from './password.js';

function validEmail(email) {
  if ([...email].length > 254) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  const atom = /^[\p{L}\p{M}\p{N}!#$%&'*+/=?^_\x60{|}~-]+$/u;
  if (!local.split('.').every((part) => atom.test(part))) return false;
  if (!/^[\p{L}\p{M}\p{N}.-]+$/u.test(domain)) return false;
  const labels = domainToASCII(domain).split('.');
  return labels.length >= 2 && labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

function readCredentials(request) {
  const fields = Object.create(null);
  for (const key of Object.keys(request.query)) {
    fields[key] = 'Unexpected query parameter.';
  }
  const { body } = request;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    fields.body = 'Send a JSON object.';
    throw validationError(fields);
  }
  for (const key of Object.keys(body)) {
    if (key !== 'email' && key !== 'password') fields[key] = 'Unexpected field.';
  }
  const email = typeof body.email === 'string' ? body.email.replaceAll('\u0085', ' ').trim() : '';
  const { password } = body;
  if (!validEmail(email)) fields.email = 'Enter a valid email address.';
  if (typeof password !== 'string' || password.length === 0 || [...password].length > 128) {
    fields.password = 'Enter a password of 1 to 128 characters.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
  return { email: email.toLowerCase(), password };
}

export function createRouter({ pool, config }) {
  const router = express.Router();

  router.post('/auth/login', express.json({ limit: '8kb' }), async (request, response) => {
    const { email, password } = readCredentials(request);
    const { rows: [account] } = await pool.query(
      'SELECT id, name, role, password_hash FROM accounts WHERE email = $1',
      [email],
    );
    if (!(await verifyPassword(password, account?.password_hash))) {
      throw new ApiError(401, 'UNAUTHENTICATED', 'Invalid email or password.');
    }

    const { id, name, role } = account;
    const token = jwt.sign({}, config.jwtSecret, { algorithm: 'HS256', subject: id, expiresIn: 86_400 });
    response.set('Cache-Control', 'no-store').json({ token, user: { id, name, role } });
  });
  return router;
}
