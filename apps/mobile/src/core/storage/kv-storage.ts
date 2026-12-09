import { createMMKV } from 'react-native-mmkv';

/**
 * Fast, synchronous key-value storage for NON-sensitive data
 * (preferences, UI state, cached non-PII values).
 *
 * MMKV is a JSI-backed native module: reads are synchronous, so it is safe to
 * use during render and app start. It is not encrypted here — tokens and other
 * secrets belong in `secureStorage` (Keychain / Android Keystore).
 */
const mmkv = createMMKV({ id: 'finance-app' });

export const kvStorage = {
  getString: (key: string) => mmkv.getString(key),
  setString: (key: string, value: string) => mmkv.set(key, value),
  getBoolean: (key: string) => mmkv.getBoolean(key),
  setBoolean: (key: string, value: boolean) => mmkv.set(key, value),
  getJSON<T>(key: string): T | undefined {
    const raw = mmkv.getString(key);
    if (raw === undefined) return undefined;
    try {
      return JSON.parse(raw) as T;
    } catch {
      mmkv.remove(key);
      return undefined;
    }
  },
  setJSON: (key: string, value: unknown) => mmkv.set(key, JSON.stringify(value)),
  remove: (key: string) => mmkv.remove(key),
};

/** Central registry of keys so features don't collide or invent ad-hoc strings. */
export const StorageKeys = {
  lastSignInEmail: 'auth.lastSignInEmail',
  /** Non-secret profile of the signed-in user, so the app can open while offline. */
  cachedUser: 'session.cachedUser',
  /** Selected RTK Query cache entries (see core/store/api-cache-persistence). */
  apiCache: 'api.cache',
  devSimulateOffline: 'dev.simulateOffline',
} as const;
