import type { Store } from '@reduxjs/toolkit';

import { apiCacheRehydrated, baseApi, isPersistedEndpoint, type PersistedQueries } from '@/core/api';
import type { SessionState } from '@/core/session';
import { kvStorage, StorageKeys } from '@/core/storage';

/**
 * Keeps selected RTK Query results on disk (MMKV) so they survive an app
 * restart and can be shown while offline.
 *
 * Why not redux-persist? It persists whole slices; we only want a handful of
 * fulfilled query entries, with a version number we control. This is ~50
 * lines and easy to reason about.
 *
 * Bump CACHE_VERSION whenever the shape of a persisted response changes, so
 * old data on users' devices is discarded instead of crashing new code.
 */
const CACHE_VERSION = 1;
const SAVE_DEBOUNCE_MS = 1_000;

interface PersistedCache {
  version: number;
  savedAt: number;
  queries: PersistedQueries;
}

type ApiState = ReturnType<typeof baseApi.reducer>;
type PersistableState = { api: ApiState; session: SessionState };

/** Read saved entries and load them into the cache. Synchronous (MMKV), so it runs before the first render. */
export function hydrateApiCache(store: Store<PersistableState>) {
  const saved = kvStorage.getJSON<PersistedCache>(StorageKeys.apiCache);
  if (!saved) return;
  if (saved.version !== CACHE_VERSION) {
    kvStorage.remove(StorageKeys.apiCache);
    return;
  }
  store.dispatch(apiCacheRehydrated(saved.queries));
}

/**
 * Keep every allow-listed entry that has data. A refetch that fails while
 * offline marks the entry `rejected` but RTK Query keeps its previous data —
 * we save that last good data as `fulfilled` (dropping the error), otherwise
 * going offline would wipe the very data we want to show offline.
 */
function selectPersistableQueries(queries: ApiState['queries']): PersistedQueries {
  const result: PersistedQueries = {};
  for (const [cacheKey, entry] of Object.entries(queries)) {
    if (!entry || entry.data === undefined || !isPersistedEndpoint(entry.endpointName)) continue;
    const { error: _error, ...lastGood } = entry as typeof entry & { error?: unknown };
    result[cacheKey] = { ...lastGood, status: 'fulfilled' };
  }
  return result;
}

/** Save allow-listed queries whenever the cache changes (debounced). */
export function startApiCachePersistence(store: Store<PersistableState>) {
  let lastQueries: ApiState['queries'] | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const save = () => {
    const state = store.getState();
    // Never write after sign-out: the signedOut listener has just deleted the cache.
    if (state.session.status !== 'signedIn') return;
    const cache: PersistedCache = {
      version: CACHE_VERSION,
      savedAt: Date.now(),
      queries: selectPersistableQueries(state.api.queries),
    };
    kvStorage.setJSON(StorageKeys.apiCache, cache);
  };

  return store.subscribe(() => {
    const { queries } = store.getState().api;
    if (queries === lastQueries) return; // cheap reference check; most actions don't touch the cache
    lastQueries = queries;
    clearTimeout(timer);
    timer = setTimeout(save, SAVE_DEBOUNCE_MS);
  });
}
