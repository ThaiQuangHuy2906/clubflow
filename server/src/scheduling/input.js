// Request checks shared by the scheduling routes: only documented query and body fields pass.
import { validationError } from '../middleware/errors.js';

export const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// Collects one message per invalid field and keeps the first message for each.
export class Fields {
  errors = Object.create(null);

  check(condition, path, message) {
    if (!condition) this.errors[path] ??= message;
    return Boolean(condition);
  }

  object(value, allowed, path = '') {
    if (!this.check(isObject(value), path || 'body', 'Send a JSON object.')) return false;
    for (const key of Object.keys(value)) {
      this.check(allowed.includes(key), path ? path + '.' + key : key, 'Unexpected field.');
    }
    return true;
  }

  finish() {
    if (Object.keys(this.errors).length) throw validationError(this.errors);
  }
}

export function rejectQuery(request, _response, next) {
  const fields = new Fields();
  for (const key of Object.keys(request.query)) fields.check(false, key, 'Unexpected query parameter.');
  fields.finish();
  next();
}

export function rejectBody(request, _response, next) {
  const hasBody = Number(request.get('Content-Length')) > 0 || request.get('Transfer-Encoding') !== undefined;
  const fields = new Fields();
  fields.check(!hasBody, 'body', 'This request does not accept a body.');
  fields.finish();
  next();
}

export function requireObjectBody(request) {
  const fields = new Fields();
  fields.check(isObject(request.body), 'body', 'Send a JSON object.');
  fields.finish();
  return request.body;
}
