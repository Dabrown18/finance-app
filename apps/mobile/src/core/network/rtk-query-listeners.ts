import type { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { AppState } from 'react-native';

import { networkStatus } from './network-status';

/**
 * RTK Query's `refetchOnReconnect` / `refetchOnFocus` only work if something
 * dispatches its online/offline/focus actions. Its default listeners use
 * browser events (`window.online`, `visibilitychange`) that don't exist in
 * React Native, so we map them to NetInfo and AppState here.
 */
export function setupRtkQueryListeners(dispatch: ThunkDispatch<unknown, unknown, UnknownAction>) {
  return setupListeners(dispatch, (dispatch, { onOnline, onOffline, onFocus, onFocusLost }) => {
    let wasOnline = networkStatus.isOnline();
    const unsubscribeNetwork = networkStatus.subscribe(() => {
      const online = networkStatus.isOnline();
      if (online === wasOnline) return;
      wasOnline = online;
      dispatch(online ? onOnline() : onOffline());
    });

    const appStateSubscription = AppState.addEventListener('change', (state) => {
      dispatch(state === 'active' ? onFocus() : onFocusLost());
    });

    return () => {
      unsubscribeNetwork();
      appStateSubscription.remove();
    };
  });
}
