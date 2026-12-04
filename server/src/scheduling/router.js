import express from 'express';
import { requireAuth, requireCurrentRole, requireRole } from '../middleware/auth.js';
import { confirmSchedule } from './confirmation.js';
import { rejectBody, rejectQuery, requireObjectBody } from './input.js';
import { readInterview, readInterviewList, submitAssessment } from './interviews.js';
import { readSetupView, saveSetup } from './setup.js';
import { changeSchedule, readScheduleCsv, readScheduleView } from './schedule.js';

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

  router.get('/schedule', executive, read, async (_request, response) => {
    send(response, await consistently(readScheduleView));
  });

  const change = (save) => async (request, response) => {
    const view = await mutate(request, 'Executive', (client, state) =>
      changeSchedule(client, state, requireObjectBody(request), { save }),
    );
    send(response, view);
  };
  const scheduleJson = [...executive, express.json({ limit: '1mb' }), rejectQuery];
  router.post('/schedule/draft', scheduleJson, change(false));
  router.put('/schedule', scheduleJson, change(true));

  router.post('/schedule/confirmation', scheduleJson, async (request, response) => {
    const view = await mutate(request, 'Executive', (client, state) =>
      confirmSchedule(client, state, requireObjectBody(request)),
    );
    send(response, view);
  });

  router.get('/schedule/export', executive, read, async (_request, response) => {
    const csv = await consistently(readScheduleCsv);
    response
      .set({
        'Cache-Control': 'no-store',
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="schedule.csv"',
      })
      .end(csv);
  });

  const interviewer = [authenticate, requireRole('Interviewer')];

  router.get('/interviews', interviewer, read, async (request, response) => {
    const list = await consistently((client, state) => readInterviewList(client, state, request.user.id));
    send(response, list);
  });

  const readOwn = (request) =>
    consistently((client, state) => readInterview(client, state, request.params.id, request.user.id));
  router.get(
    '/interviews/:id',
    interviewer,
    async (request, response, next) => {
      response.locals.interview = await readOwn(request);
      next();
    },
    read,
    (_request, response) => send(response, response.locals.interview),
  );

  router.post(
    '/interviews/:id/assessment',
    interviewer,
    // Scope comes before the body, so a refused caller learns nothing from validation.
    async (request, _response, next) => {
      await readOwn(request);
      next();
    },
    express.json({ limit: '64kb' }),
    rejectQuery,
    async (request, response) => {
      const interview = await mutate(request, 'Interviewer', (client, state) =>
        submitAssessment(client, state, request.params.id, request.user.id, requireObjectBody(request)),
      );
      send(response, interview, 201);
    },
  );

  return router;
}
