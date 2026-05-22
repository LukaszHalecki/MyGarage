import { Text, View } from 'react-native';
import type { Inspection } from '@/types';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space, typography } from '@/constants/theme';
import { formatCurrency, formatDate } from '@/lib/utils';

interface InspectionCardProps {
  inspection: Inspection;
}

export function InspectionCard({ inspection }: InspectionCardProps) {
  const { theme } = useAppTheme();

  return (
    <View
      style={{
        backgroundColor: theme.surface,
        borderRadius: 12,
        padding: space[4],
        marginBottom: space[3],
        borderWidth: 1,
        borderColor: theme.border,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space[2] }}>
        <Text style={{ ...typography.title, color: theme.textPrimary }}>Przegląd techniczny</Text>
        <StatusBadge endDate={inspection.expiry_date} />
      </View>
      <Text style={{ ...typography.bodySm, color: theme.textTertiary }}>Wykonano: {formatDate(inspection.inspection_date)}</Text>
      <Text style={{ ...typography.bodySm, color: theme.textTertiary }}>Ważny do: {formatDate(inspection.expiry_date)}</Text>
      {inspection.station_name && (
        <Text style={{ ...typography.body, color: theme.textSecondary, marginTop: space[1] }}>{inspection.station_name}</Text>
      )}
      {inspection.result && (
        <Text style={{ ...typography.bodySm, color: theme.textSecondary, marginTop: space[1] }}>
          Wynik: {inspection.result}
        </Text>
      )}
      {inspection.cost != null && (
        <Text style={{ ...typography.title, color: theme.accent, marginTop: space[1] }}>
          {formatCurrency(inspection.cost)}
        </Text>
      )}
    </View>
  );
}
