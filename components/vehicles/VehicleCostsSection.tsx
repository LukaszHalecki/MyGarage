import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Modal, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Wrench } from 'lucide-react-native';
import { useRepairs, useCreateRepair, useRepairTotal } from '@/hooks/useRepairs';
import { useAuth } from '@/hooks/useAuth';
import { RepairCard } from '@/components/repairs/RepairCard';
import { RepairForm } from '@/components/repairs/RepairForm';
import { Button } from '@/components/ui/Button';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/layout/Screen';
import { PageScroll } from '@/components/layout/PageScroll';
import { useAppTheme } from '@/hooks/useAppTheme';
import { uploadImage } from '@/lib/data';
import { isLocalMode, LOCAL_USER_ID } from '@/lib/config';
import { formatCurrency, getNetworkErrorMessage } from '@/lib/utils';
import { space, typography } from '@/constants/theme';
import type { RepairForm as RepairFormType } from '@/lib/validators';

interface VehicleCostsSectionProps {
  vehicleId: string;
}

/** Koszty i naprawy — podsumowanie, lista i dodawanie na karcie pojazdu. */
export function VehicleCostsSection({ vehicleId }: VehicleCostsSectionProps) {
  const { theme } = useAppTheme();
  const { user } = useAuth();
  const { data: repairs = [] } = useRepairs(vehicleId);
  const createRepair = useCreateRepair(vehicleId);
  const total = useRepairTotal(repairs);
  const [modalVisible, setModalVisible] = useState(false);
  const [error, setError] = useState('');
  const [receiptUri, setReceiptUri] = useState<string | null>(null);

  const recentRepairs = repairs.slice(0, 3);
  const repairsCount = repairs.length;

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

  return (
    <View style={{ marginTop: space[6] }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[2], marginBottom: space[3] }}>
        <Icon icon={Wrench} size={18} color={theme.accent} />
        <Text style={{ ...typography.title, color: theme.textPrimary }}>Koszty i naprawy</Text>
      </View>

      <Pressable
        onPress={() => router.push(`/vehicle/${vehicleId}/repairs`)}
        style={({ pressed }) => ({
          backgroundColor: theme.accent,
          borderRadius: 16,
          padding: space[4],
          marginBottom: space[4],
          opacity: pressed ? 0.92 : 1,
        })}
      >
        <Text style={{ ...typography.bodySm, color: 'rgba(255,255,255,0.85)' }}>Suma kosztów napraw</Text>
        <Text style={{ ...typography.headingLg, color: '#FFFFFF', marginTop: space[1] }}>
          {formatCurrency(total)}
        </Text>
        <Text style={{ ...typography.bodySm, color: 'rgba(255,255,255,0.75)', marginTop: space[2] }}>
          {repairsCount === 0
            ? 'Brak wpisów — dotknij, aby dodać pierwszą naprawę'
            : repairsCount === 1
              ? '1 naprawa — dotknij, aby zobaczyć kartę napraw'
              : `${repairsCount} napraw — dotknij, aby zobaczyć kartę napraw`}
        </Text>
      </Pressable>

      <View style={{ flexDirection: 'row', gap: space[3], marginBottom: space[4] }}>
        <View style={{ flex: 1 }}>
          <Button label="Dodaj naprawę" onPress={() => setModalVisible(true)} />
        </View>
        <View style={{ flex: 1 }}>
          <Button
            label="Karta napraw"
            variant="outline"
            onPress={() => router.push(`/vehicle/${vehicleId}/repairs`)}
          />
        </View>
      </View>

      {recentRepairs.length > 0 ? (
        <>
          <Text style={{ ...typography.caption, color: theme.textTertiary, marginBottom: space[3] }}>
            OSTATNIE NAPRAWY
          </Text>
          {recentRepairs.map((repair) => (
            <RepairCard key={repair.id} repair={repair} />
          ))}
        </>
      ) : (
        <View
          style={{
            backgroundColor: theme.surface,
            borderRadius: 12,
            padding: space[5],
            borderWidth: 1,
            borderColor: theme.border,
            alignItems: 'center',
          }}
        >
          <Text style={{ ...typography.body, color: theme.textSecondary, textAlign: 'center' }}>
            Nie masz jeszcze zapisanych napraw dla tego pojazdu.
          </Text>
        </View>
      )}

      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <Screen safe edges={['top', 'bottom']}>
          <PageScroll variant="form" contentContainerStyle={{ paddingTop: space[4], paddingBottom: space[12] }}>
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
    </View>
  );
}
