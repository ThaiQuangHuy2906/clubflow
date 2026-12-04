import { domainToASCII } from 'node:url';
import multer from 'multer';
import { validationError } from '../middleware/errors.js';

const maxCvBytes = 5 * 1024 * 1024;
const maxTextFields = 24 * 60 + 4; // Minute-based windows within one day, plus four scalar fields.
const allowedFields = new Set(['positionId', 'email', 'phone', 'motivation', 'availabilityWindowIds']);
const parseUpload = multer({
  limits: {
    fileSize: maxCvBytes,
    parts: maxTextFields + 1,
    fields: maxTextFields,
    fieldSize: 16 * 1024,
    fieldNameSize: 64,
    fieldNestingDepth: 0,
  },
}).single('cv');

export function parseSubmission(request, response, next) {
  if (!request.is('multipart/form-data')) {
    return next(validationError({ body: 'Send a multipart/form-data submission.' }));
  }
  parseUpload(request, response, (error) => {
    if (!error) return next();
    if (error.code === 'LIMIT_FILE_SIZE') {
      return next(validationError({ cv: 'Upload a PDF no larger than 5 MB.' }));
    }
    return next(
      validationError({ [error.field ?? 'body']: 'Send a valid submission within the upload limits.' }),
    );
  });
}

function text(value) {
  return typeof value === 'string' && !value.includes('\0')
    ? value.replace(/^[\s\u0085]+|[\s\u0085]+$/gu, '')
    : '';
}

function validEmail(value) {
  const [local, domain, extra] = value.split('@');
  const atom = /^[\p{L}\p{M}\p{N}!#$%&'*+/=?^_\x60{|}~-]+$/u;
  if ([...value].length > 254 || extra !== undefined || !domain || !/^[\p{L}\p{M}\p{N}.-]+$/u.test(domain)) {
    return false;
  }
  const labels = domainToASCII(domain).split('.');
  return (
    local.split('.').every((part) => atom.test(part)) &&
    labels.length >= 2 &&
    labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
  );
}

export function readSubmission(request) {
  const { body, file } = request;
  const fields = Object.create(null);
  for (const key of Object.keys(request.query)) fields[key] = 'Unexpected query parameter.';
  for (const key of Object.keys(body)) {
    if (!allowedFields.has(key)) fields[key] = 'Unexpected field.';
  }

  const positionId = text(body.positionId);
  const email = text(body.email);
  const phone = text(body.phone);
  const motivation = text(body.motivation);
  const windowIds = body.availabilityWindowIds;
  if (!positionId) fields.positionId = 'Choose a published position.';
  if (!validEmail(email)) fields.email = 'Enter a valid email address.';
  if (!/^\+?\d{7,15}$/.test(phone)) fields.phone = 'Enter a phone number of 7 to 15 digits.';
  if (!motivation || motivation.split(/[\s\u0085]+/u).length > 300) {
    fields.motivation = 'Enter 1 to 300 words.';
  }
  if (
    !Array.isArray(windowIds) ||
    windowIds.length < 3 ||
    windowIds.some((id) => typeof id !== 'string' || !id || id.includes('\0')) ||
    windowIds.length !== new Set(windowIds).size
  ) {
    fields.availabilityWindowIds = 'Choose at least three distinct offered windows.';
  }
  if (file?.buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
    fields.cv = 'Upload a PDF no larger than 5 MB.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
  return { positionId, email, phone, motivation, windowIds, cv: file.buffer };
}
