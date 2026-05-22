import { Text, View } from 'react-native';
import type { ExpiryStatus } from '@/types';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies } from '@/constants/theme';
import { getExpiryLabel, getExpiryStatus } from '@/lib/notifications';

interface StatusBadgeProps {
  endDate: string;
  label?: string;
}

const statusText: Record<ExpiryStatus, string> = {
  active: 'Aktywne',
  expiring: 'Wygasa wkrótce',
  expired: 'Wygasłe',
};

export function StatusBadge({ endDate, label }: StatusBadgeProps) {
  const { theme } = useAppTheme();
  const status = getExpiryStatus(endDate);

  const palette =
    status === 'expired'
      ? { bg: theme.dangerMuted, text: theme.danger }
      : status === 'expiring'
        ? { bg: theme.warningMuted, text: theme.warning }
        : { bg: theme.successMuted, text: theme.success };

  return (
    <View
      style={{
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: palette.bg,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ fontSize: 12, fontFamily: fontFamilies.semibold, color: palette.text }}>
        {label ?? statusText[status]} · {getExpiryLabel(endDate)}
      </Text>
    </View>
  );
}
