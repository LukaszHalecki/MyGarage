import { Image, Text, View } from 'react-native';
import { Car } from 'lucide-react-native';
import type { Vehicle } from '@/types';
import { Icon } from '@/components/ui/Icon';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { VehicleBackButton } from '@/components/navigation/VehicleBackButton';
import { useAppTheme } from '@/hooks/useAppTheme';
import { layout } from '@/constants/layout';
import { formatMileage } from '@/lib/utils';
import { space, typography } from '@/constants/theme';

interface VehicleDetailHeroProps {
  vehicle: Vehicle;
}

/** Górna sekcja karty pojazdu: Cofnij, zdjęcie + marka/model i podstawowe dane. */
export function VehicleDetailHero({ vehicle }: VehicleDetailHeroProps) {
  const { theme } = useAppTheme();
  const thumb = layout.vehiclePhoto.detailHeight;

  const photoStyle = {
    width: thumb,
    height: thumb,
    borderRadius: 12,
    backgroundColor: theme.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.border,
  };

  return (
    <View style={{ marginBottom: space[4] }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: space[4],
          gap: space[3],
        }}
      >
        <VehicleBackButton />
        <ThemeToggle />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: space[4] }}>
        {vehicle.photo_url ? (
          <Image source={{ uri: vehicle.photo_url }} style={photoStyle} resizeMode="cover" />
        ) : (
          <View style={[photoStyle, { alignItems: 'center', justifyContent: 'center' }]}>
            <Icon icon={Car} size={layout.vehiclePhoto.detailPlaceholderIcon} color={theme.textTertiary} />
          </View>
        )}

        <View style={{ flex: 1, minWidth: 0, justifyContent: 'center', gap: space[1] }}>
          <Text style={{ ...typography.headingLg, color: theme.textPrimary }}>
            {vehicle.make} {vehicle.model}
          </Text>
          <Text style={{ ...typography.body, color: theme.textSecondary }}>{vehicle.year}</Text>
          <Text style={{ ...typography.body, color: theme.textSecondary }}>
            {formatMileage(vehicle.mileage)}
          </Text>
          <Text style={{ ...typography.body, color: theme.textSecondary }}>
            {vehicle.license_plate?.trim() || '—'}
          </Text>
        </View>
      </View>
    </View>
  );
}
