import { requireCurrentRole } from '../middleware/auth.js';
import { ApiError, validationError } from '../middleware/errors.js';
import { applicationDetail } from './reads.js';

function inspectJson(request, keys, { allowEmpty = false } = {}) {
  const fields = Object.create(null);
  for (const key of Object.keys(request.query)) fields[key] = 'Unexpected query parameter.';
  const { body } = request;
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body) ||
    (!allowEmpty && Object.keys(body).length === 0)
  ) {
    fields.body = 'Supply a JSON object with the required fields.';
    return { body: null, fields };
  }
  for (const key of Object.keys(body)) {
    if (!keys.includes(key)) fields[key] = 'Unexpected field.';
  }
  return { body, fields };
}

export function validateJson(request, keys) {
  const { body, fields } = inspectJson(request, keys);
  if (Object.keys(fields).length) throw validationError(fields);
  return body;
}

export function publicationRevision(request) {
  const { body, fields } = inspectJson(request, ['revision'], { allowEmpty: true });
  const revision = body?.revision;
  if (body && (!Number.isSafeInteger(revision) || revision < 0)) {
    fields.revision ??= 'Enter the current nonnegative revision.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
  return revision;
}

function trimText(value) {
  return typeof value === 'string' ? value.replace(/^[\s\u0085]+|[\s\u0085]+$/gu, '') : value;
}

function validText(value) {
  return (
    typeof value === 'string' && value.isWellFormed() && !value.includes('\0') && [...value].length <= 2000
  );
}

export function screeningWrite({ config, withTransaction, lockCampaign }, publish) {
  return async (request, response) => {
    const input = publish
      ? publicationRevision(request)
      : validateJson(request, ['status', 'privateNote', 'applicantReason']);
    const { id } = request.params;
    const detail = await withTransaction(async (client) => {
      const campaign = await lockCampaign(client);
      await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, 'Executive');
      if (!publish && campaign.schedule_locked) {
        throw new ApiError(409, 'LOCKED', 'The confirmed campaign is read-only.');
      }
      const {
        rows: [current],
      } = await client.query(
        `SELECT status, applicant_reason, private_note, screening_revision
         FROM applications WHERE campaign_id = $1 AND id = $2`,
        [campaign.id, id.includes('\0') ? '' : id],
      );
      if (!current) throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
      if (publish) {
        if (input !== current.screening_revision) {
          throw new ApiError(
            409,
            'STALE_REVISION',
            'Reload and review the current decisions before publishing.',
          );
        }
        if (!['Shortlisted', 'Rejected'].includes(current.status)) {
          throw new ApiError(409, 'SCREENING_PENDING', 'Review the application first.');
        }
        await client.query(
          `INSERT INTO screening_publications (campaign_id, application_id, revision, status, applicant_reason)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (campaign_id, application_id) DO UPDATE SET
             revision = excluded.revision, status = excluded.status, applicant_reason = excluded.applicant_reason
           WHERE screening_publications.revision IS DISTINCT FROM excluded.revision`,
          [campaign.id, id, input, current.status, current.applicant_reason],
        );
      } else {
        const fields = {};
        const status = Object.hasOwn(input, 'status') ? input.status : current.status;
        const note = Object.hasOwn(input, 'privateNote') ? trimText(input.privateNote) : current.private_note;
        const reason = Object.hasOwn(input, 'applicantReason')
          ? trimText(input.applicantReason)
          : current.applicant_reason;
        if (Object.hasOwn(input, 'status') && !['Shortlisted', 'Rejected'].includes(status)) {
          fields.status = 'Choose Shortlisted or Rejected.';
        }
        if (!validText(note)) fields.privateNote = 'Enter up to 2,000 characters.';
        if (
          Object.hasOwn(input, 'applicantReason') &&
          reason !== null &&
          (status !== 'Rejected' || !validText(reason) || reason === '')
        ) {
          fields.applicantReason = 'Enter a reason of 1 to 2,000 characters for a rejected application.';
        }
        if (Object.keys(fields).length) throw validationError(fields);
        const nextReason = status === 'Rejected' ? reason : null;
        const changed = status !== current.status || nextReason !== current.applicant_reason;
        await client.query(
          `UPDATE applications SET status = $3, applicant_reason = $4, private_note = $5,
             screening_revision = screening_revision + $6 WHERE campaign_id = $1 AND id = $2`,
          [campaign.id, id, status, nextReason, note, Number(changed)],
        );
        if (current.status === 'Shortlisted' && status !== 'Shortlisted') {
          await client.query(
            'DELETE FROM schedule_assignments WHERE campaign_id = $1 AND application_id = $2',
            [campaign.id, id],
          );
        }
      }
      if (campaign.can_begin) {
        await client.query('UPDATE campaigns SET can_begin = false WHERE id = $1', [campaign.id]);
      }
      return applicationDetail(client, id, request.user);
    });
    response.set('Cache-Control', 'no-store').json(detail);
  };
}
