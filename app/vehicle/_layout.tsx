import { Stack } from 'expo-router';
import { ThemedBackButton } from '@/components/navigation/ThemedBackButton';
import { HeaderSideSlot } from '@/components/navigation/HeaderSideSlot';
import { themedHeaderScreenOptions } from '@/lib/stack-screen-options';

export default function VehicleLayout() {
  return (
    <Stack
      screenOptions={{
        ...themedHeaderScreenOptions,
        contentStyle: { backgroundColor: 'transparent' },
        headerLeft: (props) =>
          props.canGoBack ? (
            <HeaderSideSlot>
              <ThemedBackButton {...props} />
            </HeaderSideSlot>
          ) : null,
      }}
    />
  );
}
