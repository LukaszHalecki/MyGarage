import { StyleSheet, View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';

/** Tło nagłówka Stack/Tabs — czyta motyw z kontekstu bez zmiany screenOptions. */
export function ThemedHeaderBackground() {
  const { theme } = useAppTheme();
  return <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.surface }]} />;
}
