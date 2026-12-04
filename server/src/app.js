import express from 'express';

export function createApp() {
  const app = express();
  app.use('/api', (_req, res) => {
    res.status(404).json({
      error: { code: 'NOT_FOUND', message: 'Route not found.', fields: {} },
    });
  });
  return app;
}
