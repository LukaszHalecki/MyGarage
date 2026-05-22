import { type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { space, typography } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  /** Np. przycisk „Anuluj” — w jednej kolumnie z tytułem, jak na liście pojazdów */
  leftAction?: ReactNode;
}

/** Nagłówek ekranu z przełącznikiem motywu (gdy brak nagłówka Stack). */
export function ScreenHeader({ title, subtitle, leftAction }: ScreenHeaderProps) {
  const { theme } = useAppTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: space[3],
        marginBottom: space[4],
      }}
    >
      <View style={{ flex: 1, minWidth: 0 }}>
        {leftAction ? <View style={{ marginBottom: space[2] }}>{leftAction}</View> : null}
        <Text style={{ ...typography.headingLg, color: theme.textPrimary }}>{title}</Text>
        {subtitle ? (
          <Text style={{ ...typography.body, color: theme.textSecondary, marginTop: space[1] }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <ThemeToggle />
    </View>
  );
}
