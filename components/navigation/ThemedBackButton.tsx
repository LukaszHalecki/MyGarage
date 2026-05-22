import { HeaderBackButton, type HeaderBackButtonProps } from '@react-navigation/elements';
import { useAppTheme } from '@/hooks/useAppTheme';

export function ThemedBackButton(props: HeaderBackButtonProps) {
  const { theme } = useAppTheme();
  return <HeaderBackButton {...props} tintColor={theme.textPrimary} />;
}
