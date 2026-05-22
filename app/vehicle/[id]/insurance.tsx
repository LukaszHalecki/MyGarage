import { useState } from 'react';
import { FlatList, Modal, Text, View } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useInsurance, useCreateInsurance } from '@/hooks/useInsurance';
import { InsuranceCard } from '@/components/insurance/InsuranceCard';
import { InsuranceForm } from '@/components/insurance/InsuranceForm';
import { Button } from '@/components/ui/Button';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/hooks/useAppTheme';
import { getNetworkErrorMessage } from '@/lib/utils';
import { space, typography } from '@/constants/theme';
import type { InsuranceForm as InsuranceFormType } from '@/lib/validators';

export default function InsuranceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useAppTheme();
  const { screenCenterStyle, contentFrameStyle } = useResponsiveLayout();
  const { data: insurances = [], isLoading } = useInsurance(id);
  const createInsurance = useCreateInsurance(id!);
  const [modalVisible, setModalVisible] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (data: InsuranceFormType) => {
    setError('');
    try {
      await createInsurance.mutateAsync(data);
      setModalVisible(false);
    } catch (e) {
      setError(getNetworkErrorMessage(e));
    }
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <>
      <Stack.Screen options={{ title: 'Ubezpieczenia' }} />
      <Screen>
        <View style={screenCenterStyle}>
          <View style={[contentFrameStyle, { flex: 1 }]}>
            <FlatList
              data={insurances}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <InsuranceCard insurance={item} />}
              style={{ flex: 1, width: '100%', backgroundColor: 'transparent' }}
              contentContainerStyle={{ paddingTop: space[4], paddingBottom: space[4] }}
              ListEmptyComponent={
                <Text style={{ ...typography.body, color: theme.textSecondary, textAlign: 'center', marginTop: space[8] }}>
                  Brak ubezpieczeń
                </Text>
              }
            />
            <Button label="Dodaj ubezpieczenie" onPress={() => setModalVisible(true)} />
          </View>
        </View>

        <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
          <Screen safe edges={['top', 'bottom']}>
            <PageScroll variant="form" contentContainerStyle={{ paddingBottom: space[12] }}>
              <Text style={{ ...typography.headingMd, color: theme.textPrimary, marginBottom: space[4] }}>
                Nowe ubezpieczenie
              </Text>
              {error ? <ErrorMessage message={error} /> : null}
              <InsuranceForm onSubmit={onSubmit} loading={createInsurance.isPending} />
              <View style={{ marginTop: space[4] }}>
                <Button label="Anuluj" variant="outline" onPress={() => setModalVisible(false)} />
              </View>
            </PageScroll>
          </Screen>
        </Modal>
      </Screen>
    </>
  );
}
