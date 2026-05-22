import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { Text } from 'react-native';
import { registerSchema, type RegisterForm } from '@/lib/validators';
import { signUpWithEmail } from '@/lib/auth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { getNetworkErrorMessage } from '@/lib/utils';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space, typography } from '@/constants/theme';

export default function RegisterScreen() {
  const { theme } = useAppTheme();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    setError('');
    setLoading(true);
    try {
      await signUpWithEmail(data.email, data.password);
      router.replace('/(auth)/login');
    } catch (e) {
      setError(getNetworkErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen safe edges={['top', 'bottom']}>
      <PageScroll
        variant="narrow"
        contentContainerStyle={{ justifyContent: 'center', paddingVertical: space[8] }}
      >
        <ScreenHeader title="Utwórz konto" />
        {error ? <ErrorMessage message={error} /> : null}
        <Input control={control} name="email" label="E-mail" keyboardType="email-address" autoCapitalize="none" />
        <Input control={control} name="password" label="Hasło" secureTextEntry />
        <Input control={control} name="confirmPassword" label="Potwierdź hasło" secureTextEntry />
        <Button label="Zarejestruj się" onPress={handleSubmit(onSubmit)} loading={loading} />
        <Text style={{ ...typography.body, color: theme.textSecondary, textAlign: 'center', marginTop: space[6] }}>
          Masz konto?{' '}
          <Link href="/(auth)/login" style={{ color: theme.accent, fontWeight: '600' }}>
            Zaloguj się
          </Link>
        </Text>
      </PageScroll>
    </Screen>
  );
}
