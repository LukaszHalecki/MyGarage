import { MD3DarkTheme, MD3LightTheme, configureFonts } from 'react-native-paper';
import type { TextStyle, ViewStyle } from 'react-native';

/** Interwał serwisu — km od ostatniej naprawy */
export const SERVICE_INTERVAL_KM = 15_000;

export const fontFamilies = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

export type ColorScheme = 'light' | 'dark';

export type AppTheme = {
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  accent: string;
  accentLight: string;
  accentMuted: string;
  success: string;
  successMuted: string;
  warning: string;
  warningMuted: string;
  danger: string;
  dangerMuted: string;
  progressTrack: string;
  progressFill: string;
  placeholder: string;
  cardShadow: ViewStyle;
};

export const darkTheme: AppTheme = {
  background: '#0A0A0A',
  surface: '#141414',
  surfaceElevated: '#1C1C1C',
  border: '#262626',
  borderSubtle: '#1E1E1E',
  textPrimary: '#F5F5F5',
  textSecondary: '#A3A3A3',
  textTertiary: '#525252',
  accent: '#3B82F6',
  accentLight: '#1D4ED8',
  accentMuted: 'rgba(59, 130, 246, 0.15)',
  success: '#34D399',
  successMuted: 'rgba(52, 211, 153, 0.12)',
  warning: '#FBBF24',
  warningMuted: 'rgba(251, 191, 36, 0.12)',
  danger: '#F87171',
  dangerMuted: 'rgba(248, 113, 113, 0.12)',
  progressTrack: 'rgba(255, 255, 255, 0.08)',
  progressFill: '#3B82F6',
  placeholder: '#1C1C1C',
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
};

export const lightTheme: AppTheme = {
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceElevated: '#F5F5F5',
  border: '#E5E5E5',
  borderSubtle: '#F0F0F0',
  textPrimary: '#0A0A0A',
  textSecondary: '#737373',
  textTertiary: '#A3A3A3',
  accent: '#2563EB',
  accentLight: '#1D4ED8',
  accentMuted: 'rgba(37, 99, 235, 0.08)',
  success: '#059669',
  successMuted: 'rgba(5, 150, 105, 0.08)',
  warning: '#D97706',
  warningMuted: 'rgba(217, 119, 6, 0.08)',
  danger: '#DC2626',
  dangerMuted: 'rgba(220, 38, 38, 0.08)',
  progressTrack: 'rgba(0, 0, 0, 0.06)',
  progressFill: '#2563EB',
  placeholder: '#F5F5F5',
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
};

export function getTheme(scheme: ColorScheme | null | undefined): AppTheme {
  return scheme === 'light' ? lightTheme : darkTheme;
}

/** Siatka 4px — cursorrules */
export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const screenPadding = space[5];

export const typography: Record<string, TextStyle> = {
  headingXl: {
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
    fontFamily: fontFamilies.bold,
  },
  headingLg: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.3,
    fontFamily: fontFamilies.bold,
  },
  headingMd: {
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.2,
    fontFamily: fontFamilies.semibold,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.1,
    fontFamily: fontFamilies.semibold,
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
    fontFamily: fontFamilies.regular,
  },
  bodySm: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    fontFamily: fontFamilies.regular,
  },
  caption: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    fontFamily: fontFamilies.medium,
  },
};

const paperFonts = configureFonts({
  config: {
    displayLarge: { fontFamily: fontFamilies.bold },
    displayMedium: { fontFamily: fontFamilies.bold },
    displaySmall: { fontFamily: fontFamilies.bold },
    headlineLarge: { fontFamily: fontFamilies.bold },
    headlineMedium: { fontFamily: fontFamilies.semibold },
    headlineSmall: { fontFamily: fontFamilies.semibold },
    titleLarge: { fontFamily: fontFamilies.semibold },
    titleMedium: { fontFamily: fontFamilies.medium },
    titleSmall: { fontFamily: fontFamilies.medium },
    labelLarge: { fontFamily: fontFamilies.medium },
    labelMedium: { fontFamily: fontFamilies.medium },
    labelSmall: { fontFamily: fontFamilies.medium },
    bodyLarge: { fontFamily: fontFamilies.regular },
    bodyMedium: { fontFamily: fontFamilies.regular },
    bodySmall: { fontFamily: fontFamilies.regular },
  },
});

export const paperDarkTheme = {
  ...MD3DarkTheme,
  fonts: paperFonts,
  colors: {
    ...MD3DarkTheme.colors,
    primary: darkTheme.accent,
    background: darkTheme.background,
    surface: darkTheme.surface,
  },
};

export const paperLightTheme = {
  ...MD3LightTheme,
  fonts: paperFonts,
  colors: {
    ...MD3LightTheme.colors,
    primary: lightTheme.accent,
    background: lightTheme.background,
    surface: lightTheme.surface,
  },
};

/** @deprecated użyj useAppTheme() */
export const fonts = fontFamilies;
