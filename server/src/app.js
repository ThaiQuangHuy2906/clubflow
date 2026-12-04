import express from 'express';
import { createRouter as createAuthRouter } from './auth/router.js';
import { ApiError, sendApiError } from './middleware/errors.js';

export function createApp(services = {}) {
  const app = express();
  app.use('/api', createAuthRouter(services));
  app.use('/api', (_request, _response, next) => {
    next(new ApiError(404, 'NOT_FOUND', 'Route not found.'));
  });
  app.use(sendApiError);
  return app;
}
