import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { countRows, evaluateRows, generateAssignments, schedulingContext } from './evaluate.js';
import { readScheduleRevision, readSetup, readShortlist } from './store.js';

export function createRouter(services) {
  const router = express.Router();
  const { lockCampaign, withTransaction } = services;
  const executive = [requireAuth(services), requireRole('Executive')];

  router.post('/schedule/draft', executive, express.json({ limit: '1mb' }), async (request, response) => {
    const { window } = request.body;
    const view = await withTransaction(async (client) => {
      const { id } = await lockCampaign(client);
      const setup = await readSetup(client, id);
      const shortlist = await readShortlist(client, id);
      const context = schedulingContext(setup, shortlist, window);
      const rows = evaluateRows(shortlist, context, generateAssignments(shortlist, context));
      return {
        state: 'Preview',
        revision: await readScheduleRevision(client, id),
        window,
        rows,
        counts: countRows(rows),
      };
    });
    response.set('Cache-Control', 'no-store').json(view);
  });

  return router;
}
