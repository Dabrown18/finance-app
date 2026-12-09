import { useSyncExternalStore } from 'react';

import { networkStatus } from './network-status';

/** Re-renders only when connectivity actually flips. */
export function useIsOnline(): boolean {
  return useSyncExternalStore(networkStatus.subscribe, networkStatus.isOnline);
}

export function useIsSimulatedOffline(): boolean {
  return useSyncExternalStore(networkStatus.subscribe, networkStatus.isSimulatedOffline);
}
