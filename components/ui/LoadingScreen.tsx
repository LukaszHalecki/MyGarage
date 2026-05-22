import { ActivityIndicator, Text, View } from 'react-native';
import { useOptionalAppTheme } from '@/hooks/useAppTheme';
import { typography } from '@/constants/theme';

export function LoadingScreen({ message = 'Ładowanie...' }: { message?: string }) {
  const { theme } = useOptionalAppTheme();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color={theme.accent} />
      <Text style={{ ...typography.body, color: theme.textSecondary, marginTop: 16 }}>
        {message}
      </Text>
    </View>
  );
}
