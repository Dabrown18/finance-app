import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryWithReauth } from './base-query';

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
});
