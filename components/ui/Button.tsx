import { ActivityIndicator, Pressable, Text, ViewStyle } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies, space } from '@/constants/theme';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}: ButtonProps) {
  const { theme } = useAppTheme();

  const variantStyle: Record<string, ViewStyle> = {
    primary: { backgroundColor: theme.accent, borderWidth: 0 },
    secondary: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: theme.border,
    },
    danger: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: theme.danger,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: theme.accent,
    },
  };

  const textColor: Record<string, string> = {
    primary: '#FFFFFF',
    secondary: theme.textPrimary,
    danger: theme.danger,
    outline: theme.accent,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        {
          minHeight: 52,
          borderRadius: 14,
          paddingHorizontal: space[6],
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
          transform: pressed ? [{ scale: 0.97 }] : undefined,
        },
        variantStyle[variant],
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor[variant]} />
      ) : (
        <Text
          style={{
            fontSize: 15,
            fontFamily: fontFamilies.semibold,
            color: textColor[variant],
          }}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}
