import { baseApi, refreshSession } from '@/core/api';

/** Called once at launch: trade a stored refresh token for a fresh session. */
export const sessionApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    restoreSession: build.mutation<boolean, void>({
      queryFn: async (_arg, api) => ({ data: await refreshSession(api) }),
    }),
  }),
});
