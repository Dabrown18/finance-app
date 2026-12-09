import { baseApi } from '@/core/api';
import { sessionStarted, signedOut, type AuthSession } from '@/core/session';

export interface LoginRequest {
  email: string;
  password: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<AuthSession, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(sessionStarted(data));
      },
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        // Sign out locally even if the server call fails — the user asked to leave.
        await queryFulfilled.catch(() => undefined);
        dispatch(signedOut());
      },
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation } = authApi;
