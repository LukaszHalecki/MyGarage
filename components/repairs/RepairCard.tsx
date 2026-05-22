import { Image, Text, View } from 'react-native';
import type { Repair } from '@/types';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space, typography } from '@/constants/theme';
import { formatCurrency, formatDate } from '@/lib/utils';

interface RepairCardProps {
  repair: Repair;
}

export function RepairCard({ repair }: RepairCardProps) {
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
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Text style={{ ...typography.title, color: theme.textPrimary, flex: 1 }}>{repair.title}</Text>
        {repair.cost != null && (
          <Text style={{ ...typography.title, color: theme.accent }}>{formatCurrency(repair.cost, repair.currency)}</Text>
        )}
      </View>
      <Text style={{ ...typography.bodySm, color: theme.textSecondary, marginTop: space[1] }}>
        {formatDate(repair.repair_date)}
      </Text>
      {repair.workshop_name && (
        <Text style={{ ...typography.bodySm, color: theme.textSecondary }}>{repair.workshop_name}</Text>
      )}
      {repair.mileage_at_repair != null && (
        <Text style={{ fontSize: 12, color: theme.textTertiary, marginTop: space[1] }}>
          Przebieg: {repair.mileage_at_repair.toLocaleString('pl-PL')} km
        </Text>
      )}
      {repair.description && (
        <Text style={{ ...typography.bodySm, color: theme.textSecondary, marginTop: space[2] }}>
          {repair.description}
        </Text>
      )}
      {repair.receipt_url && (
        <Image source={{ uri: repair.receipt_url }} style={{ width: '100%', height: 128, borderRadius: 8, marginTop: space[2] }} resizeMode="cover" />
      )}
    </View>
  );
}
