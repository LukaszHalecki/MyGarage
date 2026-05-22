import { Text as RNText, TextProps } from 'react-native';

/** Tekst z domyślną czcionką Plus Jakarta Sans (NativeWind) */
export function Text({ className = '', ...props }: TextProps & { className?: string }) {
  return <RNText className={`font-sans ${className}`} {...props} />;
}
