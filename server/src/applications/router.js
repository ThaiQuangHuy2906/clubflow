import { randomUUID } from 'node:crypto';
import { mkdir, open, readdir, realpath, rm } from 'node:fs/promises';
import { isAbsolute, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { readPublishedCampaign } from '../campaign/snapshots.js';
import { requireAuth, requireCurrentRole, requireRole } from '../middleware/auth.js';
import { ApiError, validationError } from '../middleware/errors.js';
import { downloadCv } from './cv-download.js';
import { exportApplications, readApplication, readApplications } from './reads.js';
import { publishResults, readNotifications, readResults, saveResult } from './results.js';
import { screeningWrite } from './screening.js';
import { parseSubmission, readSubmission } from './submission-form.js';

const frontend = fileURLToPath(new URL('../../../client/', import.meta.url));

async function preparePrivateDirectory(directory) {
  const fromFrontend = relative(frontend, directory);
  if (!isAbsolute(fromFrontend) && fromFrontend !== '..' && !fromFrontend.startsWith('..' + sep)) {
    throw new Error('UPLOAD_DIR must be outside the frontend tree.');
  }
  await mkdir(directory, { recursive: true, mode: 0o700 });
  if (relative(directory, await realpath(directory)) !== '') {
    throw new Error('UPLOAD_DIR must be a physical directory.');
  }
}

async function reconcilePrivateCvs(client, directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const generated = entries.filter(
    (entry) => entry.isFile() && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\.pdf$/u.test(entry.name),
  );
  if (!generated.length) return;
  const { rows } = await client.query('SELECT cv_storage_key FROM applications');
  const referenced = new Set(rows.map(({ cv_storage_key: key }) => key));
  for (const { name } of generated) {
    if (!referenced.has(name)) await rm(join(directory, name), { force: true });
  }
}

async function insertApplication(client, runtime, applicantId, form, key) {
  const { campaign, acceptingApplications, availabilityWindows, profile } = await readPublishedCampaign(
    client,
    applicantId,
  );
  if (runtime.schedule_locked) {
    throw new ApiError(409, 'LOCKED', 'The confirmed campaign is read-only.');
  }
  if (!acceptingApplications) {
    throw new ApiError(409, 'APPLICATIONS_CLOSED', 'Applications are closed.');
  }
  if (!profile) throw new ApiError(403, 'FORBIDDEN', 'Access denied.');

  const fields = {};
  if (!campaign.departments.some(({ positions }) => positions.some(({ id }) => id === form.positionId))) {
    fields.positionId = 'Choose a published position.';
  }
  const offeredIds = new Set(availabilityWindows.map(({ id }) => id));
  if (form.windowIds.some((id) => !offeredIds.has(id))) {
    fields.availabilityWindowIds = 'Choose windows offered by this campaign.';
  }
  if (Object.keys(fields).length) throw validationError(fields);

  const duplicate = await client.query(
    'SELECT id FROM applications WHERE campaign_id = $1 AND applicant_id = $2 AND position_id = $3',
    [campaign.id, applicantId, form.positionId],
  );
  if (duplicate.rowCount > 0) {
    throw new ApiError(409, 'DUPLICATE_APPLICATION', 'An application already exists for this position.', {
      applicationId: duplicate.rows[0].id,
    });
  }

  const id = 'A' + String(runtime.next_application_number).padStart(2, '0');
  await client.query(
    `INSERT INTO applications (
       campaign_id, id, applicant_id, position_id, student_name, student_number, faculty,
       email, phone, motivation, submitted_at, cv_storage_key, cv_size_bytes
     ) SELECT id, $2, $3, $4, $5, $6, $7, $8, $9, $10, server_time, $11, $12
       FROM campaigns WHERE id = $1`,
    [
      campaign.id,
      id,
      applicantId,
      form.positionId,
      profile.studentName,
      profile.studentNumber,
      profile.faculty,
      form.email,
      form.phone,
      form.motivation,
      key,
      form.cv.length,
    ],
  );
  await client.query(
    `INSERT INTO application_windows (campaign_id, application_id, window_id, sort_order)
     SELECT $1, $2, choice.id, choice.ordinality - 1
     FROM unnest($3::text[]) WITH ORDINALITY AS choice(id, ordinality)`,
    [campaign.id, id, form.windowIds],
  );
  await client.query(
    `UPDATE campaigns SET next_application_number = next_application_number + 1,
       availability_locked = true, can_begin = false WHERE id = $1`,
    [campaign.id],
  );
  return id;
}

export function createRouter(services) {
  const router = express.Router();
  const { config, lockCampaign, withTransaction } = services;
  const authenticate = requireAuth(services);
  const applicationReaders = [authenticate, requireRole('Applicant', 'Executive')];
  const executive = [authenticate, requireRole('Executive')];
  const executiveJson = [...executive, express.json({ limit: '48kb' })];

  router.get('/applications/:id/cv', authenticate, downloadCv(services));
  router.get('/applications', applicationReaders, readApplications(services));
  router.get('/applications/export', executive, exportApplications(services));
  router.get('/applications/:id', applicationReaders, readApplication(services));
  router.patch('/applications/:id/screening', executiveJson, screeningWrite(services, false));
  router.post('/applications/:id/screening/publication', executiveJson, screeningWrite(services, true));
  router.get('/results', executive, readResults(services));
  router.put('/applications/:id/result', executiveJson, saveResult(services));
  router.post('/results/publication', executiveJson, publishResults(services));
  router.get('/notifications', authenticate, requireRole('Applicant'), readNotifications(services));

  router.post(
    '/applications',
    authenticate,
    requireRole('Applicant'),
    parseSubmission,
    async (request, response) => {
      const form = readSubmission(request);
      const key = randomUUID() + '.pdf';
      let createdFile = false;
      let readyToCommit = false;
      let id;
      try {
        id = await withTransaction(async (client) => {
          const runtime = await lockCampaign(client);
          await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, 'Applicant');
          const applicationId = await insertApplication(client, runtime, request.user.id, form, key);
          // Submission writers share this campaign lock. A file from an interrupted
          // write can be removed only when no committed row references its key.
          await preparePrivateDirectory(config.uploadDir);
          await reconcilePrivateCvs(client, config.uploadDir);
          const file = await open(join(config.uploadDir, key), 'wx', 0o600);
          createdFile = true;
          try {
            await file.writeFile(form.cv);
            await file.sync();
          } finally {
            await file.close();
          }
          readyToCommit = true;
          return applicationId;
        });
      } catch (error) {
        // A missing COMMIT acknowledgement may still mean the row references this file.
        if (createdFile && !readyToCommit) {
          await rm(join(config.uploadDir, key), { force: true }).catch(() => {
            console.error('Could not remove an uncommitted application CV.');
          });
        }
        throw error;
      }
      response.set('Cache-Control', 'no-store').status(201).json({ id, created: true });
    },
  );
  return router;
}
