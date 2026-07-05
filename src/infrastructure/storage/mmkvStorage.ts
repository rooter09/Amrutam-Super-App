import {MMKV} from 'react-native-mmkv';
import type {StateStorage} from 'zustand/middleware';

export const MMKV_KEYS = {
  ACCESS_TOKEN: 'auth:accessToken',
  REFRESH_TOKEN: 'auth:refreshToken',
  USER_ID: 'auth:userId',
  THEME_MODE: 'app:themeMode',
  BIOMETRIC_ENABLED: 'auth:biometricEnabled',
  QUEUE_DEPTH: 'queue:depth',
  DOCTORS_LAST_SYNCED: 'doctors:lastSyncedAt',
  PRODUCTS_LAST_SYNCED: 'products:lastSyncedAt',
  RECORDS_LAST_SYNCED: 'records:lastSyncedAt',
  ONBOARDING_DONE: 'app:onboardingDone',
} as const;

export type MmkvKey = (typeof MMKV_KEYS)[keyof typeof MMKV_KEYS];

export const storage = new MMKV();

export const mmkvStorage = {
  getString(key: MmkvKey): string | undefined {
    return storage.getString(key);
  },
  setString(key: MmkvKey, value: string): void {
    storage.set(key, value);
  },
  getNumber(key: MmkvKey): number | undefined {
    return storage.getNumber(key);
  },
  setNumber(key: MmkvKey, value: number): void {
    storage.set(key, value);
  },
  getBoolean(key: MmkvKey): boolean | undefined {
    return storage.getBoolean(key);
  },
  setBoolean(key: MmkvKey, value: boolean): void {
    storage.set(key, value);
  },
  delete(key: MmkvKey): void {
    storage.delete(key);
  },
  contains(key: MmkvKey): boolean {
    return storage.contains(key);
  },
};

export const MMKVStorageAdapter: StateStorage = {
  getItem: (name: string): string | null => mmkvStorage.getString(name as MmkvKey) ?? null,
  setItem: (name: string, value: string): void => storage.set(name, value),
  removeItem: (name: string): void => storage.delete(name),
};
