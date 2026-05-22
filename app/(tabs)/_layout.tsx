import { Tabs } from 'expo-router';
import { LayoutGrid, User } from 'lucide-react-native';
import { Icon } from '@/components/ui/Icon';
import { ThemedTabBar } from '@/components/navigation/ThemedTabBar';
import { themedHeaderScreenOptions } from '@/lib/stack-screen-options';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={themedHeaderScreenOptions}
      tabBar={(props) => <ThemedTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Pojazdy',
          headerShown: false,
          tabBarIcon: ({ color, size }) => <Icon icon={LayoutGrid} size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add-vehicle"
        options={{
          title: 'Dodaj pojazd',
          href: null,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => <Icon icon={User} size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
