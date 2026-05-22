import { Text, TextInput } from 'react-native';
import { fontFamilies } from '@/constants/theme';

/** Domyślna czcionka dla wszystkich Text / TextInput (React Native) */
export function setupDefaultFonts(): void {
  const style = { fontFamily: fontFamilies.regular };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (Text as any).defaultProps = {
    ...(Text as any).defaultProps,
    style,
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (TextInput as any).defaultProps = {
    ...(TextInput as any).defaultProps,
    style,
  };
}
