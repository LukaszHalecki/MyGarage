import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AlertCircle, Car } from 'lucide-react-native';
import { Icon } from '@/components/ui/Icon';
import { useVehicles } from '@/hooks/useVehicles';
import { useVehicleSummaries } from '@/hooks/useVehicleSummaries';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Fab } from '@/components/ui/Fab';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/layout/Screen';
import { getNetworkErrorMessage } from '@/lib/utils';
import { space, typography } from '@/constants/theme';
import { ScreenHeader } from '@/components/layout/ScreenHeader';

export default function HomeScreen() {
  const { theme } = useAppTheme();
  const { screenCenterStyle, contentFrameStyle, gridColumns, gridColumnWrapperStyle } =
    useResponsiveLayout();
  const { data: vehicles = [], isLoading, isError, error, refetch, isRefetching } = useVehicles();
  const { data: summaries = {} } = useVehicleSummaries(vehicles.map((v) => v.id));

  const countLabel =
    vehicles.length === 1
      ? '1 pojazd'
      : vehicles.length < 5
        ? `${vehicles.length} pojazdy`
        : `${vehicles.length} pojazdów`;

  if (isLoading) {
    return (
      <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={theme.accent} size="large" />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={screenCenterStyle}>
        <View style={[contentFrameStyle, { flex: 1, paddingTop: space[4] }]}>
          <ScreenHeader title="Moje Pojazdy" subtitle={countLabel} />

          {isError && (
            <View style={{ alignItems: 'center', gap: space[3], paddingVertical: space[8] }}>
              <Icon icon={AlertCircle} size={48} color={theme.danger} />
              <Text style={{ ...typography.title, color: theme.textPrimary, textAlign: 'center' }}>
                Coś poszło nie tak
              </Text>
              <ErrorMessage message={getNetworkErrorMessage(error)} />
              <Button label="Spróbuj ponownie" onPress={() => refetch()} variant="secondary" />
            </View>
          )}

          {!isError && vehicles.length === 0 ? (
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                gap: space[3],
                paddingVertical: space[10],
                paddingHorizontal: space[6],
              }}
            >
              <Icon icon={Car} size={48} color={theme.textTertiary} />
              <Text style={{ ...typography.title, color: theme.textPrimary, textAlign: 'center' }}>
                Brak pojazdów
              </Text>
              <Text
                style={{
                  ...typography.body,
                  color: theme.textSecondary,
                  textAlign: 'center',
                }}
              >
                Dodaj swój pierwszy pojazd, aby zacząć
              </Text>
              <Button label="Dodaj pojazd" onPress={() => router.push('/(tabs)/add-vehicle')} />
            </View>
          ) : !isError ? (
            <>
              <Text
                style={{
                  ...typography.caption,
                  color: theme.textTertiary,
                  marginBottom: space[3],
                }}
              >
                POJAZDY
              </Text>
              <FlatList
                key={`vehicles-grid-${gridColumns}`}
                data={vehicles}
                keyExtractor={(item) => item.id}
                numColumns={gridColumns}
                columnWrapperStyle={gridColumnWrapperStyle}
                style={{ flex: 1, width: '100%', backgroundColor: 'transparent' }}
                renderItem={({ item, index }) => (
                  <VehicleCard
                    vehicle={item}
                    summary={summaries[item.id]}
                    index={index}
                    inGrid={gridColumns > 1}
                  />
                )}
                refreshControl={
                  <RefreshControl
                    refreshing={isRefetching}
                    onRefresh={refetch}
                    tintColor={theme.accent}
                  />
                }
                contentContainerStyle={{ paddingBottom: 120 }}
                showsVerticalScrollIndicator={false}
              />
            </>
          ) : null}
        </View>
      </View>

      {!isError && <Fab />}
    </Screen>
  );
}
