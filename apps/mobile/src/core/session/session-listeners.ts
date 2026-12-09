import type { ListenerMiddlewareInstance } from '@reduxjs/toolkit';

import { baseApi } from '@/core/api';
import { kvStorage, SecureKeys, secureStorage, StorageKeys } from '@/core/storage';

import { sessionStarted, signedOut } from './session-slice';

/**
 * Side effects of session changes live in ONE place instead of being repeated
 * in every login / refresh / logout call site.
 */
export function registerSessionListeners(startListening: ListenerMiddlewareInstance['startListening']) {
  startListening({
    actionCreator: sessionStarted,
    effect: async (action) => {
      await secureStorage.set(SecureKeys.refreshToken, action.payload.refreshToken);
      // Non-secret profile, so the app can open on cached data when launched offline.
      kvStorage.setJSON(StorageKeys.cachedUser, action.payload.user);
    },
  });

  startListening({
    actionCreator: signedOut,
    effect: async (_action, listenerApi) => {
      await secureStorage.remove(SecureKeys.refreshToken);
      kvStorage.remove(StorageKeys.cachedUser);
      kvStorage.remove(StorageKeys.apiCache);
      // Drop every cached response so the next user never sees the previous user's data.
      listenerApi.dispatch(baseApi.util.resetApiState());
    },
  });
}
