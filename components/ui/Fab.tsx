import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Icon } from '@/components/ui/Icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { space } from '@/constants/theme';

interface FabProps {
  onPress?: () => void;
}

export function Fab({ onPress = () => router.push('/(tabs)/add-vehicle') }: FabProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useAppTheme();
  const { contentInset, paddingHorizontal } = useResponsiveLayout();
  const right = contentInset + paddingHorizontal;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { bottom: insets.bottom + space[8] + 49, right }]}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: theme.accent,
            shadowColor: theme.accent,
          },
          pressed && styles.pressed,
        ]}
        accessibilityLabel="Dodaj pojazd"
        accessibilityRole="button"
      >
        <Icon icon={Plus} size={24} color="#FFFFFF" strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    zIndex: 100,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
});
