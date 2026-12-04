import express from 'express';
import { requireAuth, requireCurrentRole, requireRole } from '../middleware/auth.js';
import { ApiError } from '../middleware/errors.js';
import { publishCampaign } from './publication.js';
import { readPublicationForm } from './validation.js';

export function createRouter(services) {
  const router = express.Router();
  const { config, lockCampaign, withTransaction } = services;

  router.post(
    '/campaign/publication',
    requireAuth(services),
    requireRole('Executive'),
    // Allow all 30 departments and 1,500 positions, including JSON.stringify escapes.
    express.json({ limit: '48mb' }),
    async (request, response) => {
      const result = await withTransaction(async (client) => {
        const campaign = await lockCampaign(client);
        await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, 'Executive');
        if (campaign.schedule_locked) {
          throw new ApiError(409, 'LOCKED', 'The confirmed campaign is read-only.');
        }
        const draft = readPublicationForm(request);
        const serverTime = await publishCampaign(client, campaign.id, draft);
        return {
          campaignId: campaign.id,
          draft,
          published: true,
          locked: false,
          serverTime,
          demo: { enabled: config.demoEnabled, canBegin: false },
        };
      });
      response.set('Cache-Control', 'no-store').json(result);
    },
  );
  return router;
}
