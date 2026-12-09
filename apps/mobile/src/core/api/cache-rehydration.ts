import { createAction } from '@reduxjs/toolkit';

/**
 * Which RTK Query endpoints may be saved to disk. Features opt in from their
 * own folder (`persistEndpoints('getAccounts')`), so core never needs to know
 * feature endpoint names — and nothing is persisted by accident.
 */
const persistedEndpoints = new Set<string>();

export function persistEndpoints(...endpointNames: string[]) {
  endpointNames.forEach((name) => persistedEndpoints.add(name));
}

export const isPersistedEndpoint = (endpointName: string | undefined) =>
  endpointName !== undefined && persistedEndpoints.has(endpointName);

/** Saved query entries, keyed by RTK Query cache key (e.g. `getAccounts(undefined)`). */
export type PersistedQueries = Record<string, unknown>;

/** Dispatched once at launch with the entries loaded from MMKV. */
export const apiCacheRehydrated = createAction<PersistedQueries>('apiCache/rehydrated');
