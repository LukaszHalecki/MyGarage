import { useState } from 'react';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { VehicleForm } from '@/components/vehicles/VehicleForm';
import { useVehicle, useUpdateVehicle } from '@/hooks/useVehicles';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { getNetworkErrorMessage } from '@/lib/utils';
import type { VehicleForm as VehicleFormType } from '@/lib/validators';

export default function EditVehicleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: vehicle, isLoading } = useVehicle(id);
  const updateVehicle = useUpdateVehicle();
  const [error, setError] = useState('');

  const onSubmit = async (data: VehicleFormType) => {
    setError('');
    try {
      await updateVehicle.mutateAsync({
        id: id!,
        ...data,
        vin: data.vin || null,
      });
      router.back();
    } catch (e) {
      setError(getNetworkErrorMessage(e));
    }
  };

  if (isLoading || !vehicle) return <LoadingScreen />;

  return (
    <>
      <Stack.Screen options={{ title: 'Edytuj pojazd' }} />
      <Screen safe edges={['bottom']}>
        <PageScroll variant="form">
          {error ? <ErrorMessage message={error} /> : null}
          <VehicleForm
            defaultValues={vehicle}
            onSubmit={onSubmit}
            loading={updateVehicle.isPending}
            submitLabel="Zapisz zmiany"
          />
        </PageScroll>
      </Screen>
    </>
  );
}
