import type {
  BaseQueryApi,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { env } from '@/core/config';
import { networkStatus } from '@/core/network';
import {
  sessionRestoredOffline,
  sessionStarted,
  signedOut,
  type SessionState,
} from '@/core/session/session-slice';
import type { AuthSession, User } from '@/core/session/types';
import { kvStorage, SecureKeys, secureStorage, StorageKeys } from '@/core/storage';

import { mockBaseQuery } from './mock/mock-base-query';

type AppBaseQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

/** Transport: real HTTP or the in-app mock, chosen once at startup. */
const httpOrMock: AppBaseQuery = env.useMockApi
  ? mockBaseQuery
  : fetchBaseQuery({ baseUrl: env.apiUrl, timeout: 15_000 });

/**
 * Dev "simulate offline" switch: fail fast with the same error a real
 * network failure produces. We deliberately do NOT short-circuit on real
 * NetInfo state — it can be wrong (captive portals, flaky radios), so the
 * request is still attempted and allowed to fail on its own.
 */
const rawBaseQuery: AppBaseQuery = (args, api, extraOptions) => {
  if (networkStatus.isSimulatedOffline()) {
    return { error: { status: 'FETCH_ERROR', error: 'Simulated offline (dev)' } };
  }
  return httpOrMock(args, api, extraOptions);
};

const isNetworkError = (error: FetchBaseQueryError | undefined) =>
  error?.status === 'FETCH_ERROR' || error?.status === 'TIMEOUT_ERROR';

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

    const { status } = (api.getState() as { session: SessionState }).session;

    // Launched offline: we can't verify the refresh token yet, but we have a
    // stored one and know who the user is. Open the app in read-only mode on
    // cached data; the next request after reconnecting gets a 401 and lands
    // back here to refresh for real.
    if (isNetworkError(result.error)) {
      if (status === 'restoring') {
        const cachedUser = kvStorage.getJSON<User>(StorageKeys.cachedUser);
        api.dispatch(cachedUser ? sessionRestoredOffline(cachedUser) : signedOut());
      }
      return false;
    }

    // Only a definitive rejection signs the user out. A network blip while
    // offline should not wipe a valid session.
    if (result.error?.status === 401 || result.error?.status === 403) api.dispatch(signedOut());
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
