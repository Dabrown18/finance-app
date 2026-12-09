import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryWithReauth } from './base-query';
import { apiCacheRehydrated } from './cache-rehydration';

/**
 * The one RTK Query API slice for the app. It starts with no endpoints:
 * each feature calls `baseApi.injectEndpoints(...)` from its own folder, so
 * features stay independent while sharing one cache, one middleware and one
 * auth/refresh pipeline.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Me'],
  endpoints: () => ({}),

  // Offline reads:
  // - refetchOnReconnect: when NetInfo reports we're back online, every query
  //   with an active subscriber refetches (wired up in core/network).
  // - refetchOnFocus: same when the app returns to the foreground.
  // - refetchOnMountOrArgChange: data older than 30s (including data loaded
  //   from disk at launch) is shown immediately AND refreshed in the background.
  refetchOnReconnect: true,
  refetchOnFocus: true,
  refetchOnMountOrArgChange: 30,

  // Load saved entries back into the cache. RTK Query only accepts entries
  // whose status is fulfilled/rejected, and merges them into `queries`.
  extractRehydrationInfo(action) {
    if (!apiCacheRehydrated.match(action)) return undefined;
    // RTK Query's type asks for the full api state, but its reducers only read
    // `queries`, `mutations` and `provided` from it. Tags aren't persisted:
    // they're rebuilt on the next successful fetch.
    const rehydrated = {
      queries: action.payload,
      mutations: {},
      provided: { tags: {}, keys: {} },
    };
    return rehydrated as never;
  },
});
