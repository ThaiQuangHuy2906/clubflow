import express from 'express';
import { createRouter as createAuthRouter } from './auth/router.js';
import { lockCampaign } from './db/campaign.js';
import { withTransaction } from './db/transaction.js';
import { createRouter as createDemoRouter } from './demo/router.js';
import { ApiError, sendApiError } from './middleware/errors.js';

export function createApp({ pool, config } = {}) {
  const services = { pool, config, withTransaction: (work) => withTransaction(pool, work), lockCampaign };
  const app = express();
  app.use('/api', createAuthRouter(services), createDemoRouter(services));
  app.use('/api', (_request, _response, next) => {
    next(new ApiError(404, 'NOT_FOUND', 'Route not found.'));
  });
  app.use(sendApiError);
  return app;
}
