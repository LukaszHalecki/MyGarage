import { Text, View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies, space } from '@/constants/theme';

export function ErrorMessage({ message }: { message: string }) {
  const { theme } = useAppTheme();

  return (
    <View
      style={{
        borderRadius: 12,
        padding: space[4],
        marginBottom: space[4],
        borderWidth: 1,
        backgroundColor: theme.dangerMuted,
        borderColor: theme.danger,
      }}
    >
      <Text style={{ color: theme.danger, fontFamily: fontFamilies.regular }}>{message}</Text>
    </View>
  );
}
