import type { ErrorRequestHandler, RequestHandler } from 'express';

/**
 * An error we expect and want to show to the client, e.g.
 * `throw new AppError(404, 'ACCOUNT_NOT_FOUND', 'Account not found')`.
 *
 * `code` is stable and meant for code (the app can switch on it);
 * `message` is for humans and may change.
 */
export class AppError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

/** Runs when no route matched. */
export const notFound: RequestHandler = (req, _res, next) => {
  next(new AppError(404, 'NOT_FOUND', `No route for ${req.method} ${req.path}`));
};

/**
 * The one place errors turn into responses, so every failure has the same shape:
 *   { "error": { "code": "...", "message": "...", "requestId": "..." } }
 *
 * Express knows this is an error handler because it takes 4 arguments, and it
 * must be registered last. In Express 5, errors thrown inside async route
 * handlers also land here automatically.
 */
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const requestId = res.locals.requestId as string;

  let status = 500;
  let code = 'INTERNAL_ERROR';
  // Never send unexpected error details to clients: they can leak internals.
  let message = 'Something went wrong';

  if (err instanceof AppError) {
    ({ status, code, message } = err);
  } else if (err?.type === 'entity.parse.failed') {
    // Thrown by express.json() when the request body isn't valid JSON.
    status = 400;
    code = 'INVALID_JSON';
    message = 'Request body is not valid JSON';
  } else {
    // Unexpected: log the full error on the server only.
    console.error(`Unhandled error id=${requestId}`, err);
  }

  res.status(status).json({ error: { code, message, requestId } });
};
