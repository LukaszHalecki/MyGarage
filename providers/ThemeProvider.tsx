import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import * as SystemUI from 'expo-system-ui';
import {
  getTheme,
  type AppTheme,
  type ColorScheme,
} from '@/constants/theme';
import {
  applyColorScheme,
  resolveInitialColorScheme,
} from '@/lib/color-scheme';
import { StorageKeys, storage } from '@/lib/storage';

export type ThemeContextValue = {
  theme: AppTheme;
  colorScheme: ColorScheme;
  isDark: boolean;
  setColorScheme: (scheme: ColorScheme) => void;
  toggleColorScheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [colorScheme, setSchemeState] = useState<ColorScheme>(() =>
    resolveInitialColorScheme()
  );

  const theme = getTheme(colorScheme);

  useEffect(() => {
    applyColorScheme(colorScheme);
    void SystemUI.setBackgroundColorAsync(theme.background);
  }, [colorScheme, theme.background]);

  const setColorScheme = useCallback((next: ColorScheme) => {
    setSchemeState(next);
    storage.set(StorageKeys.THEME, next);
    applyColorScheme(next);
    void SystemUI.setBackgroundColorAsync(getTheme(next).background);
  }, []);

  const toggleColorScheme = useCallback(() => {
    setSchemeState((prev) => {
      const next: ColorScheme = prev === 'dark' ? 'light' : 'dark';
      storage.set(StorageKeys.THEME, next);
      applyColorScheme(next);
      void SystemUI.setBackgroundColorAsync(getTheme(next).background);
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      colorScheme,
      isDark: colorScheme === 'dark',
      setColorScheme,
      toggleColorScheme,
    }),
    [theme, colorScheme, setColorScheme, toggleColorScheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
  return useAppThemeFromContext();
}

function useAppThemeFromContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeContext must be used within ThemeProvider');
  }
  return ctx;
}
