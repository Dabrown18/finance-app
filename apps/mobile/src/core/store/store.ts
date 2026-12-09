import { combineSlices, configureStore, createListenerMiddleware } from '@reduxjs/toolkit';

import { baseApi } from '@/core/api';
import { registerSessionListeners, sessionSlice } from '@/core/session';

/**
 * Global store. Rule of thumb for what goes here:
 * - Server data → RTK Query cache (baseApi), never copied into slices.
 * - Client state many screens need (session) → a slice.
 * - Everything else (form inputs, toggles) → component state.
 */
const rootReducer = combineSlices(sessionSlice, baseApi);

const listenerMiddleware = createListenerMiddleware();
registerSessionListeners(listenerMiddleware.startListening);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware).concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
