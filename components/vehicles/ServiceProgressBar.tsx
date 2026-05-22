import { Text, View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies, space } from '@/constants/theme';
import { kmUntilNextService } from '@/lib/vehicle-service';

interface ServiceProgressBarProps {
  currentMileage: number;
  mileageAtLastService: number | null | undefined;
}

export function ServiceProgressBar({
  currentMileage,
  mileageAtLastService,
}: ServiceProgressBarProps) {
  const { theme } = useAppTheme();
  const kmLeft = kmUntilNextService(currentMileage, mileageAtLastService);

  return (
    <View
      style={{
        paddingHorizontal: space[5],
        paddingBottom: space[4],
        paddingTop: space[2],
      }}
    >
      <Text
        style={{
          fontSize: 11,
          fontFamily: fontFamilies.regular,
          color: theme.textTertiary,
        }}
      >
        Serwis za {kmLeft.toLocaleString('pl-PL')} km
      </Text>
    </View>
  );
}
