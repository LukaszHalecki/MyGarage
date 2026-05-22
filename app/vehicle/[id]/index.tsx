import { Alert, Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { useVehicle, useDeleteVehicle } from '@/hooks/useVehicles';
import { useInsurance } from '@/hooks/useInsurance';
import { useInspections } from '@/hooks/useInspections';
import { VehicleStats } from '@/components/vehicles/VehicleStats';
import { VehicleDetailHero } from '@/components/vehicles/VehicleDetailHero';
import { VehicleCostsSection } from '@/components/vehicles/VehicleCostsSection';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { getNetworkErrorMessage } from '@/lib/utils';
import { getExpiryLabel } from '@/lib/notifications';
import { space, typography } from '@/constants/theme';

export default function VehicleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useAppTheme();
  const { screenCenterStyle } = useResponsiveLayout();
  const { data: vehicle, isLoading } = useVehicle(id);
  const { data: insurances = [] } = useInsurance(id);
  const { data: inspections = [] } = useInspections(id);
  const deleteVehicle = useDeleteVehicle();

  const ocInsurance = insurances.find((i) => i.insurance_type === 'OC') ?? insurances[0];
  const latestInspection = inspections[0];

  const confirmDelete = () => {
    Alert.alert('Usuń pojazd', 'Czy na pewno chcesz usunąć ten pojazd? Tej operacji nie można cofnąć.', [
      { text: 'Anuluj', style: 'cancel' },
      {
        text: 'Usuń',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteVehicle.mutateAsync(id!);
            router.replace('/(tabs)');
          } catch (e) {
            Alert.alert('Błąd', getNetworkErrorMessage(e));
          }
        },
      },
    ]);
  };

  if (isLoading || !vehicle) return <LoadingScreen />;

  const linkCard = {
    flex: 1,
    backgroundColor: theme.surface,
    borderRadius: 12,
    padding: space[3],
    borderWidth: 1,
    borderColor: theme.border,
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen>
        <View style={screenCenterStyle}>
          <PageScroll variant="default" style={{ flex: 1, width: '100%' }}>
            <VehicleDetailHero vehicle={vehicle} />

            <VehicleStats vehicleId={id!} ocInsurance={ocInsurance} latestInspection={latestInspection} />

            <VehicleCostsSection vehicleId={id!} />

            <View
              style={{
                backgroundColor: theme.surface,
                borderRadius: 16,
                padding: space[4],
                marginTop: space[6],
                borderWidth: 1,
                borderColor: theme.border,
              }}
            >
              <Text style={{ ...typography.caption, color: theme.textTertiary, marginBottom: space[3] }}>
                DANE POJAZDU
              </Text>
              {vehicle.vin ? <InfoRow label="VIN" value={vehicle.vin} /> : null}
              {vehicle.fuel_type ? <InfoRow label="Paliwo" value={vehicle.fuel_type} /> : null}
              {vehicle.engine_capacity ? <InfoRow label="Silnik" value={`${vehicle.engine_capacity} L`} /> : null}
              {vehicle.color ? <InfoRow label="Kolor" value={vehicle.color} /> : null}
              {vehicle.notes ? <InfoRow label="Notatki" value={vehicle.notes} /> : null}
            </View>

            <View style={{ flexDirection: 'row', gap: space[3], marginTop: space[4] }}>
              <Pressable onPress={() => router.push(`/vehicle/${id}/insurance`)} style={linkCard}>
                <Text style={{ ...typography.caption, color: theme.textTertiary }}>Ubezpieczenie</Text>
                <Text style={{ ...typography.title, color: theme.textPrimary, marginTop: space[1] }}>
                  {ocInsurance ? getExpiryLabel(ocInsurance.end_date) : 'Brak'}
                </Text>
              </Pressable>
              <Pressable onPress={() => router.push(`/vehicle/${id}/inspection`)} style={linkCard}>
                <Text style={{ ...typography.caption, color: theme.textTertiary }}>Przegląd</Text>
                <Text style={{ ...typography.title, color: theme.textPrimary, marginTop: space[1] }}>
                  {latestInspection ? getExpiryLabel(latestInspection.expiry_date) : 'Brak'}
                </Text>
              </Pressable>
            </View>

            <View style={{ marginTop: space[4] }}>
              <Button label="Edytuj pojazd" variant="outline" onPress={() => router.push(`/vehicle/${id}/edit`)} />
            </View>

            <View style={{ marginTop: space[6], marginBottom: space[4] }}>
              <Button label="Usuń pojazd" variant="danger" onPress={confirmDelete} loading={deleteVehicle.isPending} />
            </View>
          </PageScroll>
        </View>
      </Screen>
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  const { theme } = useAppTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: space[4],
        paddingVertical: space[2],
        borderBottomWidth: 1,
        borderBottomColor: theme.borderSubtle,
      }}
    >
      <Text style={{ ...typography.bodySm, color: theme.textSecondary }}>{label}</Text>
      <Text style={{ ...typography.body, color: theme.textPrimary, flex: 1, textAlign: 'right' }}>{value}</Text>
    </View>
  );
}
