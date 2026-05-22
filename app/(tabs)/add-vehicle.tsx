import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { VehicleForm } from '@/components/vehicles/VehicleForm';
import { useCreateVehicle } from '@/hooks/useVehicles';
import { useAuth } from '@/hooks/useAuth';
import { uploadImage } from '@/lib/data';
import { isLocalMode, LOCAL_USER_ID } from '@/lib/config';
import type { VehicleForm as VehicleFormType } from '@/lib/validators';
import { getNetworkErrorMessage } from '@/lib/utils';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { AddVehicleCancelButton } from '@/components/navigation/AddVehicleCancelButton';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/hooks/useAppTheme';
import { layout } from '@/constants/layout';
import { space, typography } from '@/constants/theme';

function goToVehicleList() {
  router.replace('/(tabs)');
}

export default function AddVehicleScreen() {
  const { theme } = useAppTheme();
  const { screenCenterStyle } = useResponsiveLayout('form');
  const { user } = useAuth();
  const createVehicle = useCreateVehicle();
  const [error, setError] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  };

  const onSubmit = async (data: VehicleFormType) => {
    const userId = isLocalMode() ? LOCAL_USER_ID : user?.id;
    if (!userId) {
      Alert.alert('Błąd', 'Brak zalogowanego użytkownika.');
      return;
    }
    setError('');
    try {
      let photo_url: string | null = null;
      if (photoUri) {
        const path = `${userId}/${Date.now()}.jpg`;
        photo_url = await uploadImage('vehicles', path, photoUri);
      }
      await createVehicle.mutateAsync({
        ...data,
        user_id: userId,
        vin: data.vin || null,
        license_plate: data.license_plate || null,
        fuel_type: data.fuel_type || null,
        color: data.color || null,
        notes: data.notes || null,
        engine_capacity: data.engine_capacity ?? null,
        photo_url,
      });
      Alert.alert('Sukces', 'Pojazd został dodany.', [{ text: 'OK', onPress: goToVehicleList }]);
    } catch (e) {
      const msg = getNetworkErrorMessage(e);
      setError(msg);
      Alert.alert('Nie udało się dodać pojazdu', msg);
    }
  };

  return (
    <Screen>
      <View style={screenCenterStyle}>
        <PageScroll variant="form" style={{ flex: 1, width: '100%' }} contentContainerStyle={{ paddingTop: space[4] }}>
          <ScreenHeader title="Dodaj pojazd" leftAction={<AddVehicleCancelButton />} />
          {error ? <ErrorMessage message={error} /> : null}
          <Pressable
            onPress={pickImage}
            style={{
              borderRadius: 12,
              height: layout.vehiclePhoto.formHeight,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: space[4],
              borderWidth: 1,
              borderColor: theme.border,
              backgroundColor: theme.surface,
            }}
          >
            <Text style={{ ...typography.body, color: theme.textSecondary }}>
              {photoUri ? 'Zdjęcie wybrane — dotknij aby zmienić' : 'Dodaj zdjęcie pojazdu'}
            </Text>
          </Pressable>
          <VehicleForm embedded onSubmit={onSubmit} loading={createVehicle.isPending} submitLabel="Dodaj pojazd" />
        </PageScroll>
      </View>
    </Screen>
  );
}
