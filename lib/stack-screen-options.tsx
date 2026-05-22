import { ThemedHeaderBackground } from '@/components/navigation/ThemedHeaderBackground';
import { ThemedHeaderTitle } from '@/components/navigation/ThemedHeaderTitle';
import { HeaderSideSlot } from '@/components/navigation/HeaderSideSlot';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

/**
 * Stabilne opcje nagłówka — bez kolorów z theme w obiekcie screenOptions,
 * żeby przełącznik motywu nie resetował aktywnej zakładki / ekranu.
 */
export const themedHeaderScreenOptions = {
  headerShadowVisible: false,
  headerBackTitle: 'Wstecz',
  headerTitleAlign: 'center' as const,
  headerRight: () => (
    <HeaderSideSlot align="right">
      <ThemeToggle />
    </HeaderSideSlot>
  ),
  headerBackground: () => <ThemedHeaderBackground />,
  headerTitle: (props: { children: string }) => <ThemedHeaderTitle>{props.children}</ThemedHeaderTitle>,
} as const;
