import { Image, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Car } from 'lucide-react-native';
import { Icon } from '@/components/ui/Icon';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { Vehicle } from '@/types';
import type { VehicleSummary } from '@/hooks/useVehicleSummaries';
import { useAppTheme } from '@/hooks/useAppTheme';
import { layout } from '@/constants/layout';
import { space, typography } from '@/constants/theme';
import { formatMileage } from '@/lib/utils';
import { StatusPill } from '@/components/ui/StatusPill';
import { ServiceProgressBar } from './ServiceProgressBar';

interface VehicleCardProps {
  vehicle: Vehicle;
  summary?: VehicleSummary;
  index?: number;
  /** Kafelek w siatce (szeroki ekran) — bez dolnego marginesu, równa szerokość kolumny */
  inGrid?: boolean;
}

export function VehicleCard({ vehicle, summary, index = 0, inGrid = false }: VehicleCardProps) {
  const { theme } = useAppTheme();
  const ocStatus = summary?.ocStatus ?? 'active';
  const ocBadgeLabel = summary?.ocBadgeLabel ?? 'Brak OC';
  return (
    <Animated.View entering={FadeInDown.delay(index * 60).springify()} style={inGrid ? { flex: 1 } : undefined}>
      <Pressable
        onPress={() => router.push(`/vehicle/${vehicle.id}`)}
        style={({ pressed }) => [
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            borderWidth: 1,
            borderRadius: 20,
            marginBottom: inGrid ? 0 : space[3],
            overflow: 'hidden',
            opacity: pressed ? 0.92 : 1,
            flex: inGrid ? 1 : undefined,
          },
          theme.cardShadow,
        ]}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: space[5],
            gap: space[3],
          }}
        >
          {vehicle.photo_url ? (
            <Image
              source={{ uri: vehicle.photo_url }}
              style={{
                width: layout.vehiclePhoto.card,
                height: layout.vehiclePhoto.card,
                borderRadius: 12,
              }}
              resizeMode="cover"
            />
          ) : (
            <View
              style={{
                width: layout.vehiclePhoto.card,
                height: layout.vehiclePhoto.card,
                borderRadius: 12,
                backgroundColor: theme.placeholder,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon icon={Car} size={layout.vehiclePhoto.cardIcon} color={theme.textTertiary} />
            </View>
          )}

          <View style={{ flex: 1, justifyContent: 'center', minWidth: 0, paddingRight: space[2] }}>
            <Text
              numberOfLines={1}
              style={{ ...typography.title, color: theme.textPrimary }}
            >
              {vehicle.make} {vehicle.model}
            </Text>
            <Text
              numberOfLines={1}
              style={{
                ...typography.bodySm,
                color: theme.textSecondary,
                marginTop: space[1],
              }}
            >
              {vehicle.year} · {formatMileage(vehicle.mileage)}
            </Text>
          </View>

          <View style={{ alignItems: 'flex-end', justifyContent: 'center' }}>
            <Text
              style={{
                ...typography.caption,
                color: theme.textTertiary,
                marginBottom: space[1],
              }}
            >
              OC
            </Text>
            <StatusPill status={ocStatus} label={ocBadgeLabel} />
          </View>
        </View>

        <ServiceProgressBar
          currentMileage={vehicle.mileage}
          mileageAtLastService={summary?.mileageAtLastService}
        />
      </Pressable>
    </Animated.View>
  );
}
