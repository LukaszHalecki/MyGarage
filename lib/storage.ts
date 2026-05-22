import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageKeys = {
  SESSION: 'session',
  ONBOARDING_DONE: 'onboarding_done',
  THEME: 'theme',
} as const;

type StorageAdapter = {
  getString: (key: string) => string | undefined;
  getBoolean: (key: string) => boolean | undefined;
  set: (key: string, value: string | boolean) => void;
  delete: (key: string) => void;
};

function createWebStorage(): StorageAdapter {
  const ls = typeof localStorage !== 'undefined' ? localStorage : null;

  return {
    getString: (key) => ls?.getItem(key) ?? undefined,
    getBoolean: (key) => {
      const v = ls?.getItem(key);
      if (v === 'true') return true;
      if (v === 'false') return false;
      return undefined;
    },
    set: (key, value) => {
      ls?.setItem(key, String(value));
    },
    delete: (key) => {
      ls?.removeItem(key);
    },
  };
}

function createNativeStorage(): StorageAdapter {
  const { MMKV } = require('react-native-mmkv') as typeof import('react-native-mmkv');
  const mmkv = new MMKV({ id: 'mygarage-storage' });
  return {
    getString: (key) => mmkv.getString(key),
    getBoolean: (key) => mmkv.getBoolean(key),
    set: (key, value) => mmkv.set(key, value),
    delete: (key) => mmkv.delete(key),
  };
}

/** AsyncStorage tylko jako zapas na natywnej webview — głównie używamy localStorage / MMKV */
export const storage: StorageAdapter =
  Platform.OS === 'web' ? createWebStorage() : createNativeStorage();

export function getJson<T>(key: string): T | null {
  const raw = storage.getString(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setJson(key: string, value: unknown): void {
  storage.set(key, JSON.stringify(value));
}
