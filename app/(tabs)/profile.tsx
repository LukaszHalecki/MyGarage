import { Alert, Text, View } from 'react-native';
import { useAuth, useOnboarding } from '@/hooks/useAuth';
import { useAppTheme } from '@/hooks/useAppTheme';
import { signOut } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/layout/Screen';
import { PageContent } from '@/components/layout/PageContent';
import { isLocalMode, isSupabaseConfigured } from '@/lib/config';
import { clearLocalDatabase } from '@/lib/local-db';
import { router } from 'expo-router';
import { space, typography } from '@/constants/theme';

export default function ProfileScreen() {
  const { theme } = useAppTheme();
  const { user } = useAuth();
  const { resetOnboarding } = useOnboarding();
  const local = isLocalMode();

  const handleSignOut = () => {
    if (local) {
      Alert.alert(
        'Reset aplikacji',
        'Usunąć wszystkie lokalne dane i wrócić do ekranu powitalnego?',
        [
          { text: 'Anuluj', style: 'cancel' },
          {
            text: 'Resetuj',
            style: 'destructive',
            onPress: () => {
              clearLocalDatabase();
              resetOnboarding();
              router.replace('/onboarding');
            },
          },
        ]
      );
      return;
    }
    Alert.alert('Wylogowanie', 'Czy na pewno chcesz się wylogować?', [
      { text: 'Anuluj', style: 'cancel' },
      { text: 'Wyloguj', style: 'destructive', onPress: () => signOut() },
    ]);
  };

  return (
    <Screen>
      <View style={{ flex: 1, width: '100%', alignItems: 'center' }}>
        <PageContent variant="narrow" style={{ marginTop: space[8] }}>
          <View
            style={{
              backgroundColor: theme.surface,
              borderRadius: 16,
              padding: space[6],
              marginBottom: space[6],
              borderWidth: 1,
              borderColor: theme.border,
            }}
          >
            <Text style={{ ...typography.bodySm, color: theme.textSecondary }}>Konto</Text>
            <Text style={{ ...typography.title, color: theme.textPrimary, marginTop: space[1] }}>
              {user?.email ?? '—'}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: theme.surface,
              borderRadius: 16,
              padding: space[6],
              marginBottom: space[6],
              borderWidth: 1,
              borderColor: theme.border,
            }}
          >
            <Text style={{ ...typography.bodySm, color: theme.textSecondary, marginBottom: space[2] }}>
              Tryb pracy
            </Text>
            <Text style={{ ...typography.body, color: theme.accent }}>
              {local ? 'Lokalny (dane na urządzeniu)' : 'Supabase (chmura)'}
            </Text>
            {!local && (
              <Text style={{ ...typography.bodySm, color: theme.textTertiary, marginTop: space[2] }}>
                {isSupabaseConfigured() ? 'Połączono z Supabase' : 'Brak konfiguracji .env.local'}
              </Text>
            )}
          </View>
          <Text
            style={{
              ...typography.bodySm,
              color: theme.textTertiary,
              textAlign: 'center',
              marginBottom: space[4],
            }}
          >
            MyGarage v1.0.0
          </Text>
          <Button
            label={local ? 'Resetuj dane lokalne' : 'Wyloguj się'}
            variant="danger"
            onPress={handleSignOut}
          />
        </PageContent>
      </View>
    </Screen>
  );
}
