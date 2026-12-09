import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';

import type { AuthSession, User } from '@/core/session/types';

/**
 * In-app fake backend so the mobile app can be built before the Express API
 * exists. It speaks the same contract (paths, status codes, error bodies) the
 * real API will, so swapping is a config flag: EXPO_PUBLIC_USE_MOCK_API=false.
 *
 * All data is fictional. Access tokens expire after 60s on purpose so the
 * refresh flow in base-query.ts is exercised during normal use.
 */
const ACCESS_TOKEN_TTL_MS = 60_000;
const LATENCY_MS = 400;

const users: (User & { password: string })[] = [
  { id: 'u_1', email: 'demo@finance.test', password: 'demo1234', firstName: 'Avery', lastName: 'Demo' },
];

type MockResult = { status: number; data: unknown };
type Handler = (body: Record<string, unknown>, headers: Record<string, string>) => MockResult;

const publicUser = ({ password: _password, ...user }: User & { password: string }): User => user;

function issueSession(user: User & { password: string }): AuthSession {
  return {
    accessToken: `mock-access.${user.id}.${Date.now() + ACCESS_TOKEN_TTL_MS}`,
    refreshToken: `mock-refresh.${user.id}.${Math.random().toString(36).slice(2)}`,
    user: publicUser(user),
  };
}

function userFromAccessToken(authorization: string | undefined) {
  const token = authorization?.replace(/^Bearer /, '') ?? '';
  const [prefix, userId, expiresAt] = token.split('.');
  if (prefix !== 'mock-access' || Number(expiresAt) < Date.now()) return undefined;
  return users.find((u) => u.id === userId);
}

const unauthorized: MockResult = {
  status: 401,
  data: { code: 'unauthorized', message: 'Your session has expired.' },
};

const handlers: Record<string, Handler> = {
  'POST /auth/login': (body) => {
    const user = users.find(
      (u) => u.email === String(body.email).toLowerCase() && u.password === body.password,
    );
    return user
      ? { status: 200, data: issueSession(user) }
      : { status: 401, data: { code: 'invalid_credentials', message: 'Email or password is incorrect.' } };
  },
  // Stateless check so a refresh token survives JS reloads of the mock.
  // The real API will store hashed tokens and rotate/revoke them server-side.
  'POST /auth/refresh': (body) => {
    const [prefix, userId] = String(body.refreshToken ?? '').split('.');
    const user = prefix === 'mock-refresh' ? users.find((u) => u.id === userId) : undefined;
    return user ? { status: 200, data: issueSession(user) } : unauthorized;
  },
  'POST /auth/logout': () => ({ status: 204, data: null }),
  'GET /me': (_body, headers) => {
    const user = userFromAccessToken(headers.authorization);
    return user ? { status: 200, data: publicUser(user) } : unauthorized;
  },
};

export const mockBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
) => {
  const { url, method = 'GET', body, headers } = typeof args === 'string' ? { url: args } : args;
  const handler = handlers[`${method.toUpperCase()} ${url}`];

  await new Promise((resolve) => setTimeout(resolve, LATENCY_MS));
  if (api.signal.aborted) {
    return { error: { status: 'CUSTOM_ERROR', error: 'Request was cancelled.' } };
  }
  if (!handler) {
    return { error: { status: 404, data: { code: 'not_found', message: `No mock for ${method} ${url}` } } };
  }

  const normalizedHeaders = Object.fromEntries(
    Object.entries((headers ?? {}) as Record<string, string>).map(([k, v]) => [k.toLowerCase(), v]),
  );
  const result = handler((body ?? {}) as Record<string, unknown>, normalizedHeaders);
  return result.status >= 400
    ? { error: { status: result.status, data: result.data } }
    : { data: result.data };
};
