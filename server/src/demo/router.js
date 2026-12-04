import express from 'express';
import { clearCampaignRecords } from '../db/campaign.js';
import { removeSeedFiles } from '../db/seed-cvs.js';
import { requireAuth, requireCurrentRole, requireRole } from '../middleware/auth.js';
import { ApiError, validationError } from '../middleware/errors.js';

const clockSteps = new Map([
  [
    'pastClose',
    {
      select: `SELECT (closes_at::timestamptz + INTERVAL '1 minute')::text AS target
             FROM campaign_snapshots WHERE campaign_id = $1 AND kind = 'published'`,
      missingCode: 'CAMPAIGN_REQUIRED',
      missingMessage: 'Publish the campaign first.',
    },
  ],
  [
    'pastInterviews',
    {
      select: `SELECT (((interview_date + end_time) AT TIME ZONE INTERVAL '7 hours') + INTERVAL '1 minute')::text AS target
             FROM interview_setups WHERE campaign_id = $1`,
      missingCode: 'SETUP_REQUIRED',
      missingMessage: 'Save interview setup first.',
    },
  ],
]);

function readAction(request) {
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
    if (key !== 'action') fields[key] = 'Unexpected field.';
  }
  if (body.action !== 'beginCreation' && !clockSteps.has(body.action)) {
    fields.action = 'Choose a supported demo step.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
  return body.action;
}

async function beginCreation(client, campaign) {
  if (!campaign.can_begin) {
    throw new ApiError(409, 'CREATION_UNAVAILABLE', 'Creation is available only on a pristine demo.');
  }
  const retiredKeys = await clearCampaignRecords(client, campaign.id);
  await client.query(
    `UPDATE campaigns SET can_begin = false, next_application_number = 1, availability_locked = false,
       schedule_locked = false, results_revision = 0, results_published_at = NULL
     WHERE id = $1`,
    [campaign.id],
  );
  return retiredKeys;
}

async function advanceClock(client, campaignId, action) {
  const step = clockSteps.get(action);
  const {
    rows: [clock],
  } = await client.query(step.select, [campaignId]);
  if (!clock) throw new ApiError(409, step.missingCode, step.missingMessage);

  const { rowCount } = await client.query(
    `UPDATE campaigns AS campaign
     SET server_time = $2::timestamptz, can_begin = false,
       results_revision = campaign.results_revision + CASE WHEN EXISTS (
         SELECT 1 FROM interviews AS interview
         LEFT JOIN decisions AS decision
           ON decision.campaign_id = interview.campaign_id AND decision.application_id = interview.application_id
         WHERE interview.campaign_id = campaign.id AND decision.case_status IS NULL
           AND ((interview.interview_date + interview.end_time) AT TIME ZONE INTERVAL '7 hours') > campaign.server_time
           AND ((interview.interview_date + interview.end_time) AT TIME ZONE INTERVAL '7 hours') <= $2::timestamptz
       ) THEN 1 ELSE 0 END
     WHERE campaign.id = $1 AND campaign.server_time <= $2::timestamptz`,
    [campaignId, clock.target],
  );
  if (rowCount === 0) throw new ApiError(409, 'CLOCK_BACKWARD', 'The demo clock cannot move backwards.');
}

async function readStepResult(client, campaignId, action) {
  const {
    rows: [result],
  } = await client.query(
    `SELECT rtrim(rtrim(to_char(server_time AT TIME ZONE INTERVAL '7 hours',
               'YYYY-MM-DD"T"HH24:MI:SS.US'), '0'), '.') || '+07:00' AS "serverTime",
            can_begin AS "canBegin"
     FROM campaigns WHERE id = $1`,
    [campaignId],
  );
  return { action, ...result };
}

export function createRouter(services) {
  const router = express.Router();
  const { config, lockCampaign, withTransaction } = services;
  if (!config?.demoEnabled) return router;

  router.post(
    '/demo/steps',
    requireAuth(services),
    requireRole('Executive'),
    express.json({ limit: '8kb' }),
    async (request, response) => {
      const action = readAction(request);
      const { result, retiredKeys } = await withTransaction(async (client) => {
        const campaign = await lockCampaign(client);
        // A request may have waited for the campaign lock while the account changed.
        await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, 'Executive');
        let retiredKeys = [];
        if (action === 'beginCreation') retiredKeys = await beginCreation(client, campaign);
        else await advanceClock(client, campaign.id, action);
        return { result: await readStepResult(client, campaign.id, action), retiredKeys };
      });
      // A failed transaction must leave the CVs available to the original applications.
      await removeSeedFiles(config.uploadDir, retiredKeys).catch(() => {
        console.error('Could not remove retired demo CVs.');
      });
      response.json(result);
    },
  );
  return router;
}
