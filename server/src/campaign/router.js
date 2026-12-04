import express from 'express';
import { requireAuth, requireCurrentRole, requireRole } from '../middleware/auth.js';
import { ApiError } from '../middleware/errors.js';
import { saveCampaign } from './snapshots.js';
import { readCampaignForm } from './validation.js';

export function createRouter(services) {
  const router = express.Router();
  const { config, lockCampaign, withTransaction } = services;

  const executiveJson = [
    requireAuth(services),
    requireRole('Executive'),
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

  router.put('/campaign/draft', executiveJson, save(false));
  router.post('/campaign/publication', executiveJson, save(true));
  return router;
}
