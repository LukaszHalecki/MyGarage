import { Appearance, Platform } from 'react-native';
import { StyleSheet, colorScheme as interopColorScheme } from 'react-native-css-interop';
import type { ColorScheme } from '@/constants/theme';
import { StorageKeys, storage } from '@/lib/storage';

const STYLE_ID = 'mygarage-theme-vars';

function getDarkModeClassName(): string {
  const flag = StyleSheet.getFlag?.('darkMode');
  if (!flag) return 'dark';
  const parts = flag.split(' ');
  return parts[1] || 'dark';
}

export function readStoredColorScheme(): ColorScheme | null {
  const saved = storage.getString(StorageKeys.THEME);
  if (saved === 'light' || saved === 'dark') return saved;
  return null;
}

export function getSystemColorScheme(): ColorScheme {
  return Appearance.getColorScheme() === 'light' ? 'light' : 'dark';
}

export function resolveInitialColorScheme(): ColorScheme {
  return readStoredColorScheme() ?? getSystemColorScheme();
}

function injectWebThemeStyle(isDark: boolean): void {
  if (typeof document === 'undefined') return;

  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement('style');
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }

  const bg = isDark ? '#0A0A0A' : '#FAFAFA';
  const fg = isDark ? '#F5F5F5' : '#0A0A0A';

  el.textContent = `
    :root {
      --app-background: ${bg};
      --app-foreground: ${fg};
    }
    html, body, #root, #root > div, [data-testid="expo-router-universal-root"] {
      background-color: ${bg} !important;
      background-image: none !important;
      color: ${fg} !important;
    }
  `;
}

function applyWebDomTheme(scheme: ColorScheme): void {
  if (typeof document === 'undefined') return;

  const isDark = scheme === 'dark';
  const darkClass = getDarkModeClassName();
  const root = document.documentElement;

  root.classList.toggle(darkClass, isDark);
  root.style.colorScheme = scheme;
  root.style.setProperty('--app-background', isDark ? '#0A0A0A' : '#FAFAFA');
  root.style.setProperty('--app-foreground', isDark ? '#F5F5F5' : '#0A0A0A');

  injectWebThemeStyle(isDark);
}

/** Synchronizuje motyw: NativeWind, Appearance (mobile) i DOM (web). */
export function applyColorScheme(scheme: ColorScheme): void {
  if (Platform.OS === 'web') {
    applyWebDomTheme(scheme);
    try {
      interopColorScheme.set(scheme);
    } catch {
      /* ignore */
    }
    return;
  }

  try {
    interopColorScheme.set(scheme);
  } catch {
    /* ignore */
  }
  Appearance.setColorScheme(scheme);
}
