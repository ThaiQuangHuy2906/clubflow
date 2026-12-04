import express from 'express';
import { requireAuth, requireCurrentRole, requireRole } from '../middleware/auth.js';
import { countRows, evaluateRows, generateAssignments, schedulingContext } from './evaluate.js';
import { rejectBody, rejectQuery, requireObjectBody } from './input.js';
import { readSetupView, saveSetup } from './setup.js';
import { readScheduleRevision, readSetup, readShortlist } from './store.js';

export function createRouter(services) {
  const router = express.Router();
  const { config, lockCampaign, withTransaction } = services;
  const authenticate = requireAuth(services);
  const executive = [authenticate, requireRole('Executive')];
  const read = [rejectQuery, rejectBody];

  // Reads share the campaign lock, so one reply never mixes the states before and after a write.
  const consistently = (work) => withTransaction(async (client) => work(client, await lockCampaign(client)));
  // A write may have waited for the lock, so the caller's current role is checked again on this client.
  const mutate = (request, role, work) =>
    consistently(async (client, state) => {
      await requireCurrentRole(client, request.get('Authorization'), config.jwtSecret, role);
      return work(client, state);
    });
  const send = (response, body, status = 200) =>
    response.status(status).set('Cache-Control', 'no-store').json(body);

  router.get('/campaign/setup', executive, read, async (_request, response) => {
    send(response, await consistently(readSetupView));
  });

  router.put(
    '/campaign/setup',
    executive,
    express.json({ limit: '256kb' }),
    rejectQuery,
    async (request, response) => {
      const view = await mutate(request, 'Executive', (client, state) =>
        saveSetup(client, state, requireObjectBody(request)),
      );
      send(response, view);
    },
  );

  router.post('/schedule/draft', executive, express.json({ limit: '1mb' }), async (request, response) => {
    const { window } = request.body;
    const view = await consistently(async (client, { id }) => {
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
    send(response, view);
  });

  return router;
}
