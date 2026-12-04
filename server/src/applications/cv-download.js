import { constants } from 'node:fs';
import { open, realpath } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { ApiError, validationError } from '../middleware/errors.js';

const cvKey = /^(?:seed-)?[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\.pdf$/;

function validateDownload(request) {
  const fields = Object.create(null);
  for (const key of Object.keys(request.query)) fields[key] = 'Unexpected query parameter.';
  if (Number(request.get('Content-Length')) > 0 || request.get('Transfer-Encoding')) {
    fields.body = 'This request does not accept a body.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
}

export function downloadCv({ config, pool }) {
  return async (request, response) => {
    validateDownload(request);
    const { id } = request.params;
    if (id.includes('\0')) throw new ApiError(404, 'NOT_FOUND', 'Application not found.');

    const {
      rows: [cv],
    } = await pool.query(
      `SELECT application.cv_storage_key, application.cv_size_bytes,
              account.role = 'Executive'
              OR (account.role = 'Applicant' AND application.applicant_id = account.id)
              OR (account.role = 'Interviewer' AND campaign.schedule_locked AND EXISTS (
                SELECT 1 FROM interviews AS interview
                WHERE interview.campaign_id = application.campaign_id
                  AND interview.application_id = application.id
                  AND interview.interviewer_id = account.id
              )) AS permitted
       FROM applications AS application
       JOIN campaigns AS campaign ON campaign.id = application.campaign_id
       JOIN accounts AS account ON account.id = $2
       WHERE application.id = $1`,
      [id, request.user.id],
    );
    if (!cv) throw new ApiError(404, 'NOT_FOUND', 'Application not found.');
    if (!cv.permitted) throw new ApiError(403, 'FORBIDDEN', 'Access denied.');

    if (!cvKey.test(cv.cv_storage_key)) throw new Error('Invalid stored CV key.');
    const path = join(config.uploadDir, cv.cv_storage_key);
    if (relative(path, await realpath(path)) !== '') throw new Error('Invalid stored CV path.');
    const file = await open(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
    try {
      const stat = await file.stat();
      if (!stat.isFile() || stat.size !== cv.cv_size_bytes) throw new Error('Invalid stored CV file.');
      response.set({
        'Cache-Control': 'no-store',
        'Content-Disposition': 'attachment; filename="cv.pdf"',
        'Content-Length': String(stat.size),
        'Content-Type': 'application/pdf',
        'X-Content-Type-Options': 'nosniff',
      });
      await pipeline(file.createReadStream({ end: stat.size - 1, autoClose: false }), response);
    } finally {
      await file.close();
    }
  };
}
