import express from 'express';
import { requireAuth, requireCurrentRole, requireRole } from '../middleware/auth.js';
import { ApiError, validationError } from '../middleware/errors.js';
import { readCampaignDraft, readPublishedCampaign, saveCampaign } from './snapshots.js';
import { readCampaignForm } from './validation.js';

function validateRead(request, _response, next) {
  const fields = Object.create(null);
  for (const key of Object.keys(request.query)) fields[key] = 'Unexpected query parameter.';
  if (Number(request.get('Content-Length')) > 0 || request.get('Transfer-Encoding')) {
    fields.body = 'This request does not accept a body.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
  next();
}

export function createRouter(services) {
  const router = express.Router();
  const { config, pool, lockCampaign, withTransaction } = services;

  const authenticate = requireAuth(services);
  const executive = [authenticate, requireRole('Executive')];
  const executiveJson = [
    ...executive,
    // Allow all 30 departments and 1,500 positions, including JSON.stringify escapes.
    express.json({ limit: '48mb' }),
  ];
  const save = (publish) => async (request, response) => {
    const result = await withTransaction(async (client) => {
      const campaign = await lockCampaign(client);
      await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, 'Executive');
      if (campaign.schedule_locked) {
        throw new ApiError(409, 'LOCKED', 'The confirmed campaign is read-only.');
      }
      const draft = readCampaignForm(request, publish);
      const { serverTime, published } = await saveCampaign(client, campaign.id, draft, publish);
      return {
        campaignId: campaign.id,
        draft,
        published,
        locked: false,
        serverTime,
        demo: { enabled: config.demoEnabled, canBegin: false },
      };
    });
    response.set('Cache-Control', 'no-store').json(result);
  };

  router.get(
    '/campaign',
    (request, response, next) => {
      if (request.get('Authorization') === undefined) return next();
      return authenticate(request, response, next);
    },
    validateRead,
    async (request, response) => {
      const applicantId = request.user?.role === 'Applicant' ? request.user.id : null;
      const result = await readPublishedCampaign(pool, applicantId);
      response.set('Cache-Control', 'no-store').json(result);
    },
  );

  router.get('/campaign/draft', executive, validateRead, async (_request, response) => {
    const { canBegin, ...state } = await readCampaignDraft(pool);
    response.set('Cache-Control', 'no-store').json({
      ...state,
      demo: { enabled: config.demoEnabled, canBegin: config.demoEnabled && canBegin },
    });
  });
  router.put('/campaign/draft', executiveJson, save(false));
  router.post('/campaign/publication', executiveJson, save(true));
  return router;
}
