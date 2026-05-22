import { Text, View } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Car, FileText, Wrench, Warehouse } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useOnboarding } from '@/hooks/useAuth';
import { useAppTheme } from '@/hooks/useAppTheme';
import { router } from 'expo-router';
import { isLocalMode } from '@/lib/config';
import { PageContent } from '@/components/layout/PageContent';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { space, typography } from '@/constants/theme';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const STEPS = [
  {
    icon: Car,
    title: 'Twoje pojazdy w jednym miejscu',
    desc: 'Dodawaj samochody, motocykle i śledź przebieg.',
  },
  {
    icon: Wrench,
    title: 'Historia napraw',
    desc: 'Zapisuj serwisy, koszty i zdjęcia paragonów.',
  },
  {
    icon: FileText,
    title: 'Ubezpieczenia i przeglądy',
    desc: 'Otrzymuj przypomnienia 30 dni przed terminem.',
  },
] as const;

export default function OnboardingScreen() {
  const { theme } = useAppTheme();
  const { paddingHorizontal } = useResponsiveLayout('narrow');
  const { completeOnboarding } = useOnboarding();

  const finish = () => {
    completeOnboarding();
    if (!isLocalMode()) {
      router.replace('/(auth)/login');
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <Screen safe edges={['top', 'bottom']}>
      <View style={{ position: 'absolute', top: space[4], right: paddingHorizontal, zIndex: 10 }}>
        <ThemeToggle />
      </View>
      <View style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
        <PageContent variant="narrow">
        <View style={{ alignItems: 'center', marginBottom: space[6] }}>
          <Icon icon={Warehouse} size={48} color={theme.accent} />
          <Text
            style={{
              ...typography.headingLg,
              color: theme.textPrimary,
              textAlign: 'center',
              marginTop: space[3],
            }}
          >
            Mój Garaż
          </Text>
        </View>
        <Text
          style={{
            ...typography.body,
            color: theme.textSecondary,
            textAlign: 'center',
            marginBottom: space[8],
          }}
        >
          Zarządzaj flotą jak profesjonalista
        </Text>
        {STEPS.map((step) => (
          <View
            key={step.title}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: space[8],
              gap: space[4],
            }}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: theme.surfaceElevated,
                borderWidth: 1,
                borderColor: theme.border,
              }}
            >
              <Icon icon={step.icon} size={24} color={theme.accent} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ ...typography.title, color: theme.textPrimary }}>{step.title}</Text>
              <Text style={{ ...typography.bodySm, color: theme.textSecondary, marginTop: space[1] }}>
                {step.desc}
              </Text>
            </View>
          </View>
        ))}
        <Button label="Rozpocznij" onPress={finish} />
        </PageContent>
      </View>
    </Screen>
  );
}
