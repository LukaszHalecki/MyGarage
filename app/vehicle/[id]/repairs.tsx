import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { FlatList, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useRepairs, useCreateRepair, useRepairTotal } from '@/hooks/useRepairs';
import { useAuth } from '@/hooks/useAuth';
import { RepairCard } from '@/components/repairs/RepairCard';
import { RepairForm } from '@/components/repairs/RepairForm';
import { Button } from '@/components/ui/Button';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Screen } from '@/components/layout/Screen';
import { useAppTheme } from '@/hooks/useAppTheme';
import { uploadImage } from '@/lib/data';
import { isLocalMode, LOCAL_USER_ID } from '@/lib/config';
import { formatCurrency, getNetworkErrorMessage } from '@/lib/utils';
import { PageContent } from '@/components/layout/PageContent';
import { PageScroll } from '@/components/layout/PageScroll';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { space, typography } from '@/constants/theme';
import type { RepairForm as RepairFormType } from '@/lib/validators';

export default function RepairsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useAppTheme();
  const { screenCenterStyle, contentFrameStyle } = useResponsiveLayout();
  const { user } = useAuth();
  const { data: repairs = [], isLoading } = useRepairs(id);
  const createRepair = useCreateRepair(id!);
  const total = useRepairTotal(repairs);
  const [modalVisible, setModalVisible] = useState(false);
  const [error, setError] = useState('');
  const [receiptUri, setReceiptUri] = useState<string | null>(null);

  const pickReceipt = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled) setReceiptUri(result.assets[0].uri);
  };

  const onSubmit = async (data: RepairFormType) => {
    setError('');
    try {
      let receipt_url: string | null = null;
      const userId = isLocalMode() ? LOCAL_USER_ID : user?.id;
      if (receiptUri && userId) {
        receipt_url = await uploadImage('receipts', `${userId}/${Date.now()}.jpg`, receiptUri);
      }
      await createRepair.mutateAsync({ ...data, receipt_url });
      setModalVisible(false);
      setReceiptUri(null);
    } catch (e) {
      setError(getNetworkErrorMessage(e));
    }
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <>
      <Stack.Screen options={{ title: 'Karta napraw' }} />
      <Screen>
        <View style={screenCenterStyle}>
          <View style={[contentFrameStyle, { flex: 1 }]}>
            <View
              style={{
                backgroundColor: theme.accent,
                marginTop: space[4],
                borderRadius: 16,
                padding: space[4],
              }}
            >
              <Text style={{ ...typography.bodySm, color: 'rgba(255,255,255,0.8)' }}>Suma kosztów napraw</Text>
              <Text style={{ ...typography.headingLg, color: '#FFFFFF' }}>{formatCurrency(total)}</Text>
            </View>

            <FlatList
              data={repairs}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <RepairCard repair={item} />}
              style={{ flex: 1, width: '100%', backgroundColor: 'transparent' }}
              contentContainerStyle={{ paddingTop: space[4], paddingBottom: space[4] }}
              ListEmptyComponent={
                <Text style={{ ...typography.body, color: theme.textSecondary, textAlign: 'center', marginTop: space[8] }}>
                  Brak napraw — dodaj pierwszą
                </Text>
              }
            />

            <Button label="Dodaj naprawę" onPress={() => setModalVisible(true)} />
          </View>
        </View>

        <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
          <Screen safe edges={['top', 'bottom']}>
            <PageScroll variant="form" contentContainerStyle={{ paddingBottom: space[12] }}>
              <Text style={{ ...typography.headingMd, color: theme.textPrimary, marginBottom: space[4] }}>
                Nowa naprawa
              </Text>
              {error ? <ErrorMessage message={error} /> : null}
              <Pressable
                onPress={pickReceipt}
                style={{
                  backgroundColor: theme.surfaceElevated,
                  borderRadius: 12,
                  padding: space[4],
                  marginBottom: space[4],
                  borderWidth: 1,
                  borderColor: theme.border,
                }}
              >
                <Text style={{ ...typography.body, color: theme.textSecondary, textAlign: 'center' }}>
                  {receiptUri ? 'Paragon dodany' : 'Dodaj zdjęcie paragonu'}
                </Text>
              </Pressable>
              <RepairForm onSubmit={onSubmit} loading={createRepair.isPending} />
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
