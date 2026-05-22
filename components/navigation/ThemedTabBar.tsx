import { useMemo } from 'react';
import { BottomTabBar, type BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies, space } from '@/constants/theme';

/**
 * Pasek zakładek z kolorami z kontekstu motywu.
 * Nadpisuje opcje w descriptorach zamiast screenOptions — nie resetuje aktywnej zakładki.
 */
export function ThemedTabBar({ state, descriptors, ...rest }: BottomTabBarProps) {
  const { theme } = useAppTheme();

  const themedDescriptors = useMemo(() => {
    const next = { ...descriptors };
    for (const key of Object.keys(next)) {
      next[key] = {
        ...next[key],
        options: {
          ...next[key].options,
          tabBarActiveTintColor: theme.accent,
          tabBarInactiveTintColor: theme.textTertiary,
          tabBarLabelStyle: { fontSize: 10, fontFamily: fontFamilies.medium },
          tabBarStyle: {
            backgroundColor: theme.surface,
            borderTopColor: theme.borderSubtle,
            borderTopWidth: 1,
            height: 49,
            paddingBottom: space[2],
            paddingTop: space[2],
          },
        },
      };
    }
    return next;
  }, [descriptors, theme]);

  return <BottomTabBar state={state} descriptors={themedDescriptors} {...rest} />;
}
