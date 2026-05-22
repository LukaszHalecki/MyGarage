import { Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { fontFamilies, space } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';

export function AddVehicleCancelButton() {
  const { theme } = useAppTheme();

  return (
    <Pressable
      onPress={() => router.back()}
      style={{ paddingHorizontal: space[3], paddingVertical: space[2] }}
    >
      <Text style={{ color: theme.accent, fontFamily: fontFamilies.semibold }}>Anuluj</Text>
    </Pressable>
  );
}
