import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { space } from '@/constants/theme';

/** Przycisk powrotu na karcie pojazdu. */
export function VehicleBackButton() {
  return (
    <Button
      label="Cofnij"
      variant="outline"
      onPress={() => router.back()}
      style={{ minHeight: 40, paddingHorizontal: space[4], alignSelf: 'flex-start' }}
    />
  );
}
