import { randomUUID } from 'node:crypto';
import type { RequestHandler } from 'express';

const REQUEST_ID_HEADER = 'X-Request-Id';

/**
 * Gives every request an ID and logs one line when it finishes.
 *
 * The ID is sent back in the X-Request-Id response header and included in
 * every log line and error response. When a user reports "it failed", the ID
 * on their error lets you find that exact request in the logs.
 *
 * If a caller (the mobile app, a gateway) already sent an ID, we reuse it so
 * one ID follows the request across systems.
 */
export const requestContext: RequestHandler = (req, res, next) => {
  const incoming = req.get(REQUEST_ID_HEADER);
  const requestId = incoming && incoming.length <= 100 ? incoming : randomUUID();
  res.locals.requestId = requestId;
  res.set(REQUEST_ID_HEADER, requestId);

  const startedAt = performance.now();
  // 'finish' fires after the response is sent, so we know the status and time.
  res.on('finish', () => {
    const ms = Math.round(performance.now() - startedAt);
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms id=${requestId}`);
  });

  next();
};
