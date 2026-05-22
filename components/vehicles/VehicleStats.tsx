import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space, typography } from '@/constants/theme';
import type { Insurance, Inspection } from '@/types';

interface VehicleStatsProps {
  vehicleId: string;
  ocInsurance?: Insurance | null;
  latestInspection?: Inspection | null;
}

export function VehicleStats({ vehicleId, ocInsurance, latestInspection }: VehicleStatsProps) {
  const { theme } = useAppTheme();

  const cardStyle = {
    flex: 1,
    minWidth: 140,
    backgroundColor: theme.surface,
    borderRadius: 16,
    padding: space[4],
    borderWidth: 1,
    borderColor: theme.border,
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: space[3],
        width: '100%',
        marginTop: space[2],
      }}
    >
      <Pressable onPress={() => router.push(`/vehicle/${vehicleId}/insurance`)} style={cardStyle}>
        <Text style={{ ...typography.bodySm, color: theme.textSecondary, marginBottom: space[2] }}>
          Ubezpieczenie OC
        </Text>
        {ocInsurance ? (
          <StatusBadge endDate={ocInsurance.end_date} />
        ) : (
          <Text style={{ ...typography.bodySm, color: theme.textTertiary }}>Brak danych</Text>
        )}
      </Pressable>
      <Pressable onPress={() => router.push(`/vehicle/${vehicleId}/inspection`)} style={cardStyle}>
        <Text style={{ ...typography.bodySm, color: theme.textSecondary, marginBottom: space[2] }}>
          Przegląd techniczny
        </Text>
        {latestInspection ? (
          <StatusBadge endDate={latestInspection.expiry_date} />
        ) : (
          <Text style={{ ...typography.bodySm, color: theme.textTertiary }}>Brak danych</Text>
        )}
      </Pressable>
    </View>
  );
}
