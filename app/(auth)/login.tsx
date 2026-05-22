import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { loginSchema, type LoginForm } from '@/lib/validators';
import { signInWithEmail, signInWithGoogle, signInWithFacebook } from '@/lib/auth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { getNetworkErrorMessage } from '@/lib/utils';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space, typography } from '@/constants/theme';

export default function LoginScreen() {
  const { theme } = useAppTheme();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setError('');
    setLoading(true);
    try {
      await signInWithEmail(data.email, data.password);
    } catch (e) {
      setError(getNetworkErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const oauth = async (fn: () => Promise<unknown>) => {
    setError('');
    setLoading(true);
    try {
      await fn();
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
        <ScreenHeader title="Witaj ponownie" subtitle="Zaloguj się do MyGarage" />
        {error ? <ErrorMessage message={error} /> : null}
        <Input control={control} name="email" label="E-mail" keyboardType="email-address" autoCapitalize="none" />
        <Input control={control} name="password" label="Hasło" secureTextEntry />
        <Button label="Zaloguj się" onPress={handleSubmit(onSubmit)} loading={loading} />
        <View style={{ marginVertical: space[6], alignItems: 'center' }}>
          <Text style={{ ...typography.bodySm, color: theme.textTertiary, marginBottom: space[4] }}>
            lub kontynuuj przez
          </Text>
          <View style={{ flexDirection: 'row', gap: space[3], width: '100%' }}>
            <View style={{ flex: 1 }}>
              <Button label="Google" variant="outline" onPress={() => oauth(signInWithGoogle)} disabled={loading} />
            </View>
            <View style={{ flex: 1 }}>
              <Button label="Facebook" variant="outline" onPress={() => oauth(signInWithFacebook)} disabled={loading} />
            </View>
          </View>
        </View>
        <Text style={{ ...typography.body, color: theme.textSecondary, textAlign: 'center' }}>
          Nie masz konta?{' '}
          <Link href="/(auth)/register" style={{ color: theme.accent, fontWeight: '600' }}>
            Zarejestruj się
          </Link>
        </Text>
      </PageScroll>
    </Screen>
  );
}
