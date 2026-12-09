import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthSession, User } from './types';

/**
 * Client-owned auth state.
 *
 * - `restoring`: app just launched; we don't know yet if a stored refresh token is valid.
 * - The access token lives ONLY in memory. The refresh token is never put in
 *   Redux — a listener writes it straight to secure storage (see session-listeners).
 */
export type SessionStatus = 'restoring' | 'signedIn' | 'signedOut';

export interface SessionState {
  status: SessionStatus;
  accessToken: string | null;
  user: User | null;
}

const initialState: SessionState = {
  status: 'restoring',
  accessToken: null,
  user: null,
};

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    sessionStarted(state, action: PayloadAction<AuthSession>) {
      state.status = 'signedIn';
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user;
    },
    /**
     * Launched without a connection: trust the stored refresh token for now and
     * open the app on cached data. accessToken stays null, so the first request
     * after reconnecting triggers a real refresh.
     */
    sessionRestoredOffline(state, action: PayloadAction<User>) {
      state.status = 'signedIn';
      state.accessToken = null;
      state.user = action.payload;
    },
    signedOut(): SessionState {
      return { ...initialState, status: 'signedOut' };
    },
  },
  selectors: {
    selectSessionStatus: (state) => state.status,
    selectAccessToken: (state) => state.accessToken,
    selectCurrentUser: (state) => state.user,
  },
});

export const { sessionStarted, sessionRestoredOffline, signedOut } = sessionSlice.actions;
export const { selectSessionStatus, selectAccessToken, selectCurrentUser } = sessionSlice.selectors;
