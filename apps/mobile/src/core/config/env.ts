/**
 * Typed, validated access to build-time configuration.
 *
 * Expo inlines `process.env.EXPO_PUBLIC_*` at bundle time, and only when it is
 * referenced statically (no dynamic `process.env[key]`). Reading it once here
 * gives the rest of the app a single, typed source of truth.
 */
function readBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') return fallback;
  return value === 'true' || value === '1';
}

export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1',
  // Default to the in-app mock until the Express backend exists (Phase 5).
  useMockApi: readBoolean(process.env.EXPO_PUBLIC_USE_MOCK_API, true),
} as const;

export type Env = typeof env;
