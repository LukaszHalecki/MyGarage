import { Pressable, StyleSheet } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space } from '@/constants/theme';
import { Icon } from '@/components/ui/Icon';

interface ThemeToggleProps {
  size?: number;
}

/**
 * Ciemny motyw → słońce (przełącz na jasny).
 * Jasny motyw → księżyc (przełącz na ciemny).
 */
export function ThemeToggle({ size = 20 }: ThemeToggleProps) {
  const { theme, isDark, toggleColorScheme } = useAppTheme();

  return (
    <Pressable
      onPress={toggleColorScheme}
      accessibilityLabel={isDark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: theme.surfaceElevated,
          borderColor: theme.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      {isDark ? (
        <Icon icon={Sun} size={size} color={theme.textPrimary} strokeWidth={2} />
      ) : (
        <Icon icon={Moon} size={size} color={theme.textPrimary} strokeWidth={2} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: space[2],
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
