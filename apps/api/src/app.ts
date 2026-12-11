import express from 'express';

import { errorHandler, notFound } from './http/errors.js';
import { requestContext } from './http/request-context.js';

/**
 * Builds the Express app without starting it.
 *
 * Keeping "build the app" separate from "listen on a port" (server.ts) means
 * tests can import createApp() and send requests to it directly, without
 * opening a real port.
 *
 * Middleware runs top to bottom, so the order matters:
 *   1. requestContext: first, so every request (even failed ones) gets an ID and a log line
 *   2. express.json:   parse bodies before routes read req.body
 *   3. routes
 *   4. notFound:       only reached if no route answered
 *   5. errorHandler:   last, catches errors from everything above
 */
export function createApp() {
  const app = express();

  app.use(requestContext);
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

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
