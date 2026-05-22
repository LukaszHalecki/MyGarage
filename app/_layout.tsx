import '../global.css';
import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider } from 'react-native-paper';
import { StyleSheet, View } from 'react-native';
import { useAuth, useOnboarding } from '@/hooks/useAuth';
import { useAppFonts } from '@/hooks/useAppFonts';
import { useAppTheme } from '@/hooks/useAppTheme';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { paperDarkTheme, paperLightTheme } from '@/constants/theme';
import { registerForPushNotifications } from '@/lib/notifications';
import { isLocalMode } from '@/lib/config';
import { setupDefaultFonts } from '@/lib/setupFonts';
import { GarageBackground } from '@/components/layout/GarageBackground';
import { ThemedShell } from '@/components/layout/ThemedShell';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { applyColorScheme, resolveInitialColorScheme } from '@/lib/color-scheme';

if ('setFlag' in StyleSheet && typeof (StyleSheet as { setFlag?: (k: string, v: string) => void }).setFlag === 'function') {
  (StyleSheet as { setFlag: (k: string, v: string) => void }).setFlag('darkMode', 'class');
}

applyColorScheme(resolveInitialColorScheme());

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function ThemedStatusBar() {
  const { isDark } = useAppTheme();
  return <StatusBar style={isDark ? 'light' : 'dark'} />;
}

function AppProviders({ children }: { children: React.ReactNode }) {
  const { isDark } = useAppTheme();
  const paperTheme = isDark ? paperDarkTheme : paperLightTheme;

  return <PaperProvider theme={paperTheme}>{children}</PaperProvider>;
}

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();
  const { onboardingDone } = useOnboarding();
  const segments = useSegments();
  const router = useRouter();
  const local = isLocalMode();

  useEffect(() => {
    if (loading) return;

    const root = segments[0];
    const inAuth = root === '(auth)';
    const inOnboarding = root === 'onboarding';
    const inTabs = root === '(tabs)';
    const inVehicle = root === 'vehicle';

    if (!onboardingDone && !inOnboarding) {
      router.replace('/onboarding');
      return;
    }

    if (local && onboardingDone && !inTabs && !inAuth && !inVehicle) {
      router.replace('/(tabs)');
      return;
    }

    if (!local && onboardingDone && !isAuthenticated && !inAuth && !inVehicle) {
      router.replace('/(auth)/login');
      return;
    }

    if (!local && isAuthenticated && (inAuth || inOnboarding)) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, loading, segments, onboardingDone, local, router]);

  if (loading) {
    return (
      <View style={{ flex: 1 }}>
        <LoadingScreen />
      </View>
    );
  }

  return <>{children}</>;
}

function FontLoadingGate() {
  const fontsLoaded = useAppFonts();
  const { theme } = useAppTheme();

  useEffect(() => {
    if (fontsLoaded) {
      setupDefaultFonts();
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background }}>
        <LoadingScreen message="Ładowanie..." />
      </View>
    );
  }

  return (
    <ThemedShell>
      <AppProviders>
        <GarageBackground>
          <AuthGuard>
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: 'transparent' },
              }}
            >
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="onboarding" />
              <Stack.Screen name="(auth)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="vehicle" />
            </Stack>
          </AuthGuard>
        </GarageBackground>
        <ThemedStatusBar />
      </AppProviders>
    </ThemedShell>
  );
}

export default function RootLayout() {
  useEffect(() => {
    registerForPushNotifications();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <FontLoadingGate />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
