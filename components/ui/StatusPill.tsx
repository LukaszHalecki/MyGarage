import { Text, View } from 'react-native';
import type { ExpiryStatus } from '@/types';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies } from '@/constants/theme';

interface StatusPillProps {
  status: ExpiryStatus;
  label: string;
}

export function StatusPill({ status, label }: StatusPillProps) {
  const { theme } = useAppTheme();

  const palette =
    status === 'expired'
      ? { bg: theme.dangerMuted, text: theme.danger }
      : status === 'expiring'
        ? { bg: theme.warningMuted, text: theme.warning }
        : { bg: theme.successMuted, text: theme.success };

  return (
    <View
      style={{
        backgroundColor: palette.bg,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
      }}
    >
      <Text
        style={{
          fontSize: 12,
          fontFamily: fontFamilies.semibold,
          color: palette.text,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
