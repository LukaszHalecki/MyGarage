import { useContext } from 'react';
import { getTheme } from '@/constants/theme';
import { resolveInitialColorScheme } from '@/lib/color-scheme';
import { ThemeContext, type ThemeContextValue } from '@/providers/ThemeProvider';

export function useAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used within ThemeProvider');
  }
  return ctx;
}

/** Bezpieczny wariant — np. LoadingScreen przed pełnym drzewem providerów. */
export function useOptionalAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx;

  const scheme = resolveInitialColorScheme();
  const theme = getTheme(scheme);
  return {
    theme,
    colorScheme: scheme,
    isDark: scheme === 'dark',
    setColorScheme: () => {},
    toggleColorScheme: () => {},
  };
}

export { darkTheme, lightTheme } from '@/constants/theme';
