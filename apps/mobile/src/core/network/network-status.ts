import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';

import { kvStorage, StorageKeys } from '@/core/storage';

/**
 * Single source of truth for "can we reach the network?".
 *
 * A tiny observable (not Redux): RTK Query, the mock API and React components
 * all read it, and connectivity changes far more often than anything else
 * needs to re-render.
 *
 * Dev builds also support a persisted "simulate offline" switch, because the
 * iOS Simulator has no airplane mode.
 */
type Listener = () => void;

const listeners = new Set<Listener>();
let deviceOnline = true; // optimistic until NetInfo reports
let simulatedOffline = __DEV__ && kvStorage.getBoolean(StorageKeys.devSimulateOffline) === true;
let monitoring = false;

function emit() {
  listeners.forEach((listener) => listener());
}

// `isInternetReachable` is null while unknown — only an explicit `false` counts as offline.
function isStateOnline(state: NetInfoState): boolean {
  return state.isConnected !== false && state.isInternetReachable !== false;
}

export const networkStatus = {
  isOnline: (): boolean => deviceOnline && !simulatedOffline,
  isSimulatedOffline: (): boolean => simulatedOffline,

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  /** Dev-only. Persisted so you can test launching the app while "offline". */
  setSimulatedOffline(value: boolean) {
    if (!__DEV__) return;
    simulatedOffline = value;
    kvStorage.setBoolean(StorageKeys.devSimulateOffline, value);
    emit();
  },
};

/** Start listening to the OS. Call once at startup. */
export function startNetworkMonitoring() {
  if (monitoring) return;
  monitoring = true;
  NetInfo.addEventListener((state) => {
    const next = isStateOnline(state);
    if (next !== deviceOnline) {
      deviceOnline = next;
      emit();
    }
  });
}
