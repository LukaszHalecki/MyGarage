import { useState } from 'react';
import { FlatList, Modal, Text, View } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useInspections, useCreateInspection } from '@/hooks/useInspections';
import { InspectionCard } from '@/components/inspections/InspectionCard';
import { InspectionForm } from '@/components/inspections/InspectionForm';
import { Button } from '@/components/ui/Button';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/hooks/useAppTheme';
import { getNetworkErrorMessage } from '@/lib/utils';
import { space, typography } from '@/constants/theme';
import type { InspectionForm as InspectionFormType } from '@/lib/validators';

export default function InspectionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useAppTheme();
  const { screenCenterStyle, contentFrameStyle } = useResponsiveLayout();
  const { data: inspections = [], isLoading } = useInspections(id);
  const createInspection = useCreateInspection(id!);
  const [modalVisible, setModalVisible] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (data: InspectionFormType) => {
    setError('');
    try {
      await createInspection.mutateAsync(data);
      setModalVisible(false);
    } catch (e) {
      setError(getNetworkErrorMessage(e));
    }
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <>
      <Stack.Screen options={{ title: 'Przeglądy techniczne' }} />
      <Screen>
        <View style={screenCenterStyle}>
          <View style={[contentFrameStyle, { flex: 1 }]}>
            <FlatList
              data={inspections}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <InspectionCard inspection={item} />}
              style={{ flex: 1, width: '100%', backgroundColor: 'transparent' }}
              contentContainerStyle={{ paddingTop: space[4], paddingBottom: space[4] }}
              ListEmptyComponent={
                <Text style={{ ...typography.body, color: theme.textSecondary, textAlign: 'center', marginTop: space[8] }}>
                  Brak przeglądów
                </Text>
              }
            />
            <Button label="Dodaj przegląd" onPress={() => setModalVisible(true)} />
          </View>
        </View>

        <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
          <Screen safe edges={['top', 'bottom']}>
            <PageScroll variant="form" contentContainerStyle={{ paddingBottom: space[12] }}>
              <Text style={{ ...typography.headingMd, color: theme.textPrimary, marginBottom: space[4] }}>
                Nowy przegląd
              </Text>
              {error ? <ErrorMessage message={error} /> : null}
              <InspectionForm onSubmit={onSubmit} loading={createInspection.isPending} />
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
