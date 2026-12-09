import * as SecureStore from 'expo-secure-store';

/**
 * Encrypted storage for secrets (refresh tokens). Backed by iOS Keychain and
 * Android Keystore. Async and slower than MMKV — keep payloads tiny.
 *
 * WHEN_UNLOCKED_THIS_DEVICE_ONLY: not readable while the device is locked and
 * never migrated to a new device via backup.
 */
const options: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

export const secureStorage = {
  get: (key: string) => SecureStore.getItemAsync(key, options),
  set: (key: string, value: string) => SecureStore.setItemAsync(key, value, options),
  remove: (key: string) => SecureStore.deleteItemAsync(key, options),
};

export const SecureKeys = {
  refreshToken: 'auth.refreshToken',
} as const;
