import { combineSlices, configureStore, createListenerMiddleware } from '@reduxjs/toolkit';

import { baseApi } from '@/core/api';
import { setupRtkQueryListeners, startNetworkMonitoring } from '@/core/network';
import { registerSessionListeners, sessionSlice } from '@/core/session';

import { hydrateApiCache, startApiCachePersistence } from './api-cache-persistence';

/**
 * Global store. Rule of thumb for what goes here:
 * - Server data → RTK Query cache (baseApi), never copied into slices.
 * - Client state many screens need (session) → a slice.
 * - Everything else (form inputs, toggles) → component state.
 *
 * Feature slices are NOT listed here. A feature that needs one registers it
 * from its own folder: `rootReducer.inject(paymentsSlice)`.
 */
export const rootReducer = combineSlices(sessionSlice, baseApi);

const listenerMiddleware = createListenerMiddleware();
registerSessionListeners(listenerMiddleware.startListening);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware).concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

// Offline reads: load saved queries before the first render, keep saving them,
// and tell RTK Query when the device goes online/offline or the app is foregrounded.
hydrateApiCache(store);
startApiCachePersistence(store);
startNetworkMonitoring();
setupRtkQueryListeners(store.dispatch);
