import express from 'express';

/**
 * Builds the Express app without starting it.
 *
 * Keeping "build the app" separate from "listen on a port" (server.ts) means
 * tests can import createApp() and send requests to it directly, without
 * opening a real port.
 */
export function createApp() {
  const app = express();

  // Parse JSON request bodies into req.body.
  app.use(express.json());

  // Every route lives under /api/v1. A breaking change later becomes /api/v2,
  // so older app versions already on people's phones keep working.
  const v1 = express.Router();

  // Health check: load balancers, uptime monitors and our CI ping this to ask
  // "is the server up?". It does no real work, so it's cheap to call often.
  v1.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/v1', v1);

  return app;
}
