import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { Screen } from '@/components/layout/Screen';

/** Pusty ekran startowy — AuthGuard przekieruje na onboarding lub zakładki */
export default function Index() {
  return (
    <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
      <LoadingScreen message="Ładowanie MyGarage..." />
    </Screen>
  );
}
