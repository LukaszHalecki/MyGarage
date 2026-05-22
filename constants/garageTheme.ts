import { darkTheme } from './theme';

/**
 * @deprecated Używaj `useAppTheme()` — kolory zgodne z .cursorrules (dark jako domyślne aliasy).
 */
export const garageColors = {
  bg: darkTheme.background,
  card: darkTheme.surface,
  cardBorder: darkTheme.border,
  accent: darkTheme.accent,
  accentDim: darkTheme.accentMuted,
  text: darkTheme.textPrimary,
  textMuted: darkTheme.textSecondary,
  textDim: darkTheme.textTertiary,
  success: darkTheme.success,
  warning: darkTheme.warning,
  danger: darkTheme.danger,
  navBg: darkTheme.surface,
  tabBar: darkTheme.surface,
} as const;
