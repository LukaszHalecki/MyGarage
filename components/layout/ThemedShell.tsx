import { StyleSheet, View, type ViewProps } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useAppTheme } from '@/hooks/useAppTheme';

/** Korzeń UI z tłem zgodnym z motywem — musi być wewnątrz ThemeProvider. */
export function ThemedShell({ children, style, ...rest }: ViewProps) {
  const { theme } = useAppTheme();

  return (
    <GestureHandlerRootView style={[styles.root, { backgroundColor: theme.background }, style]} {...rest}>
      <View style={[styles.root, { backgroundColor: theme.background }]}>{children}</View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
