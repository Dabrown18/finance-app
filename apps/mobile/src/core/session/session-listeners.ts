import type { ListenerMiddlewareInstance } from '@reduxjs/toolkit';

import { baseApi } from '@/core/api';
import { SecureKeys, secureStorage } from '@/core/storage';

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
    },
  });

  startListening({
    actionCreator: signedOut,
    effect: async (_action, listenerApi) => {
      await secureStorage.remove(SecureKeys.refreshToken);
      // Drop every cached response so the next user never sees the previous user's data.
      listenerApi.dispatch(baseApi.util.resetApiState());
    },
  });
}
