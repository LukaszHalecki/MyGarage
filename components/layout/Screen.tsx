import { View, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useAppTheme } from '@/hooks/useAppTheme';

interface ScreenProps extends ViewProps {
  edges?: Edge[];
  safe?: boolean;
}

/** Pełnoekranowy kontener z tłem z motywu (dark = #0A0A0A, light = #FAFAFA). */
export function Screen({ children, style, edges, safe = false, ...rest }: ScreenProps) {
  const { theme } = useAppTheme();
  const bgStyle = { flex: 1, backgroundColor: theme.background };

  if (safe) {
    return (
      <SafeAreaView style={[bgStyle, style]} edges={edges} {...rest}>
        {children}
      </SafeAreaView>
    );
  }

  return (
    <View style={[bgStyle, style]} {...rest}>
      {children}
    </View>
  );
}
