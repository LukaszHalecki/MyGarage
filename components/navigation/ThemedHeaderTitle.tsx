import { Text, type TextProps } from 'react-native';
import { fontFamilies } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';

/** Tytuł nagłówka — aktualizuje kolor przy zmianie motywu bez resetu nawigacji. */
export function ThemedHeaderTitle({ children, style, ...rest }: TextProps) {
  const { theme } = useAppTheme();
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: fontFamilies.semibold,
          fontSize: 17,
          color: theme.textPrimary,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
