import { validationError } from '../middleware/errors.js';

const slug = /^[a-z][a-z0-9-]{0,39}$/;
const timestamp =
  /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):?[0-5]\d)$/;
const nonWhitespace = /[^\s\u0085]/u;

function validInstant(value) {
  if (typeof value !== 'string' || !timestamp.test(value) || !Number.isFinite(Date.parse(value))) {
    return false;
  }
  const date = value.slice(0, 10);
  return new Date(date + 'T00:00:00Z').toJSON()?.slice(0, 10) === date;
}

// Date.parse retains milliseconds. Compare the full fraction when the milliseconds match.
export function compareInstants(left, right) {
  const difference = Date.parse(left) - Date.parse(right);
  if (difference) return difference;
  const fraction = (value) => (value.match(/\.(\d+)/)?.[1] ?? '').replace(/0+$/, '');
  const a = fraction(left);
  const b = fraction(right);
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

function readObject(fields, value, path, allowed) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fields[path || 'body'] = 'Send a JSON object.';
    return false;
  }
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) fields[path ? path + '.' + key : key] = 'Unexpected field.';
  }
  return true;
}

function readText(fields, value, path, max, required) {
  let text = '';
  if (typeof value === 'string') {
    const start = value.search(nonWhitespace);
    if (start !== -1) {
      let end = value.length;
      while (!nonWhitespace.test(value[end - 1])) end--;
      text = value.slice(start, end);
    }
  }
  if (
    typeof value !== 'string' ||
    (required && !text) ||
    !text.isWellFormed() ||
    text.includes('\0') ||
    [...text].length > max
  ) {
    fields[path] = path === 'name' ? 'Enter the campaign name.' : 'Enter 1 to ' + max + ' characters.';
  }
  return text;
}

function readRows(fields, value, path, max, required, ids, readRow) {
  if (!Array.isArray(value) || (required && value.length === 0) || value.length > max) {
    fields[path] = (required ? 'Enter 1 to ' : 'Enter up to ') + max + ' rows.';
    return [];
  }
  return value.map((row, index) => {
    const id = row?.id;
    const indexPath = path + '.' + index;
    if (typeof id !== 'string' || !slug.test(id) || ids.has(id)) {
      fields[indexPath + '.id'] = 'Enter a unique row ID.';
      return readRow(row, indexPath);
    }
    ids.add(id);
    return readRow(row, path + '.' + id);
  });
}

export function readCampaignForm({ body, query }, publish) {
  const fields = Object.create(null);
  for (const key of Object.keys(query)) fields[key] = 'Unexpected query parameter.';
  if (
    !readObject(fields, body, '', [
      'name',
      'hostClub',
      'description',
      'instructions',
      'opensAt',
      'closesAt',
      'departments',
    ])
  ) {
    throw validationError(fields);
  }

  const { opensAt, closesAt } = body;
  if ((publish || opensAt !== '') && !validInstant(opensAt)) {
    fields.opensAt = 'Enter a timestamp with seconds and UTC offset.';
  }
  if ((publish || closesAt !== '') && !validInstant(closesAt)) {
    fields.closesAt = 'Enter a timestamp with seconds and UTC offset.';
  }
  if (opensAt && closesAt && !fields.opensAt && !fields.closesAt && compareInstants(opensAt, closesAt) >= 0) {
    fields.closesAt = 'Close after opening.';
  }

  const positionIds = new Set();
  function readPosition(row, path) {
    if (!readObject(fields, row, path, ['id', 'name', 'quota', 'description', 'requirements'])) return null;
    const { quota } = row;
    const quotaOptional = !publish && quota === null;
    if (!quotaOptional && (!Number.isInteger(quota) || quota < 1 || quota > 999)) {
      fields[path + '.quota'] = 'Enter a whole number from 1 to 999.';
    }
    return {
      id: row.id,
      name: readText(fields, row.name, path + '.name', 100, publish),
      quota,
      description: readText(fields, row.description, path + '.description', 2000, publish),
      requirements: readText(fields, row.requirements, path + '.requirements', 2000, publish),
    };
  }

  const draft = {
    name: readText(fields, body.name, 'name', 120, publish),
    hostClub: readText(fields, body.hostClub, 'hostClub', 120, publish),
    description: readText(fields, body.description, 'description', 2000, publish),
    instructions: readText(fields, body.instructions, 'instructions', 2000, publish),
    opensAt,
    closesAt,
    departments: readRows(fields, body.departments, 'departments', 30, publish, new Set(), (row, path) => {
      if (!readObject(fields, row, path, ['id', 'name', 'positions'])) return null;
      return {
        id: row.id,
        name: readText(fields, row.name, path + '.name', 100, publish),
        positions: readRows(
          fields,
          row.positions,
          path + '.positions',
          50,
          publish,
          positionIds,
          readPosition,
        ),
      };
    }),
  };
  if (Object.keys(fields).length) throw validationError(fields);
  return draft;
}
