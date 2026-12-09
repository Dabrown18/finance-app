import type {
  BaseQueryApi,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { env } from '@/core/config';
import { sessionStarted, signedOut, type SessionState } from '@/core/session/session-slice';
import type { AuthSession } from '@/core/session/types';
import { SecureKeys, secureStorage } from '@/core/storage';

import { mockBaseQuery } from './mock/mock-base-query';

type AppBaseQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

/** Transport: real HTTP or the in-app mock, chosen once at startup. */
const rawBaseQuery: AppBaseQuery = env.useMockApi
  ? mockBaseQuery
  : fetchBaseQuery({ baseUrl: env.apiUrl, timeout: 15_000 });

function withAuthHeader(args: string | FetchArgs, api: BaseQueryApi): FetchArgs {
  const request = typeof args === 'string' ? { url: args } : args;
  const { accessToken } = (api.getState() as { session: SessionState }).session;
  if (!accessToken) return request;
  return {
    ...request,
    headers: { ...(request.headers as Record<string, string>), Authorization: `Bearer ${accessToken}` },
  };
}

/**
 * Single-flight refresh: if five requests get a 401 at once, only ONE refresh
 * call goes out and all five wait on the same promise. Without this, refresh
 * token rotation would invalidate the token mid-flight and log the user out.
 */
let refreshInFlight: Promise<boolean> | null = null;

export function refreshSession(api: BaseQueryApi): Promise<boolean> {
  refreshInFlight ??= (async () => {
    const refreshToken = await secureStorage.get(SecureKeys.refreshToken);
    if (!refreshToken) {
      api.dispatch(signedOut());
      return false;
    }
    const result = await rawBaseQuery(
      { url: '/auth/refresh', method: 'POST', body: { refreshToken } },
      api,
      {},
    );
    if (result.data) {
      api.dispatch(sessionStarted(result.data as AuthSession));
      return true;
    }
    // Only a definitive rejection signs the user out. A network blip while
    // offline should not wipe a valid session.
    const status = result.error?.status;
    if (status === 401 || status === 403) api.dispatch(signedOut());
    return false;
  })().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

/** Adds the bearer token, and on a 401 refreshes once and retries the request. */
export const baseQueryWithReauth: AppBaseQuery = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(withAuthHeader(args, api), api, extraOptions);

  const url = typeof args === 'string' ? args : args.url;
  const isAuthEndpoint = url.startsWith('/auth/');
  if (result.error?.status === 401 && !isAuthEndpoint) {
    const refreshed = await refreshSession(api);
    if (refreshed) {
      result = await rawBaseQuery(withAuthHeader(args, api), api, extraOptions);
    }
  }
  return result;
};
