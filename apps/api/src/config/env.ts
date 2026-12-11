/**
 * All environment variables are read and checked here, once, at startup.
 *
 * If something is missing or invalid the server refuses to start ("fail
 * fast"), instead of starting and breaking later on the first request that
 * needs it. The rest of the code imports `env` and never touches process.env.
 */
function readPort(value: string | undefined): number {
  if (value === undefined) return 3000;
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT "${value}": expected a whole number between 1 and 65535`);
  }
  return port;
}

const nodeEnv = process.env.NODE_ENV ?? 'development';

export const env = {
  nodeEnv,
  isProduction: nodeEnv === 'production',
  port: readPort(process.env.PORT),
} as const;
