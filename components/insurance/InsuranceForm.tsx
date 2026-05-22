import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Text, View } from 'react-native';
import { insuranceSchema, type InsuranceForm as InsuranceFormType } from '@/lib/validators';
import { Input } from '@/components/ui/Input';
import { DatePicker } from '@/components/ui/DatePicker';
import { Button } from '@/components/ui/Button';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space, typography } from '@/constants/theme';
import type { InsuranceType } from '@/types';

const TYPES: InsuranceType[] = ['OC', 'AC', 'NNW'];

interface InsuranceFormProps {
  onSubmit: (data: InsuranceFormType) => Promise<void>;
  loading?: boolean;
  defaultValues?: Partial<InsuranceFormType>;
}

export function InsuranceForm({ onSubmit, loading, defaultValues }: InsuranceFormProps) {
  const { theme } = useAppTheme();
  const { control, handleSubmit, watch, setValue } = useForm<InsuranceFormType>({
    resolver: zodResolver(insuranceSchema),
    defaultValues: {
      insurance_type: 'OC',
      company: '',
      start_date: new Date().toISOString().split('T')[0],
      end_date: '',
      ...defaultValues,
    },
  });

  const selectedType = watch('insurance_type');

  return (
    <View>
      <Text style={{ ...typography.body, color: theme.textSecondary, marginBottom: space[2] }}>
        Typ ubezpieczenia *
      </Text>
      <View style={{ flexDirection: 'row', gap: space[2], marginBottom: space[4] }}>
        {TYPES.map((type) => (
          <View key={type} style={{ flex: 1 }}>
            <Button
              label={type}
              variant={selectedType === type ? 'primary' : 'outline'}
              onPress={() => setValue('insurance_type', type)}
            />
          </View>
        ))}
      </View>
      <Input control={control} name="company" label="Towarzystwo ubezpieczeniowe *" />
      <Input control={control} name="policy_number" label="Numer polisy" />
      <DatePicker control={control} name="start_date" label="Data rozpoczęcia *" />
      <DatePicker control={control} name="end_date" label="Data ważności *" />
      <Input control={control} name="cost" label="Koszt (PLN)" keyboardType="numeric" />
      <Button label="Zapisz ubezpieczenie" onPress={handleSubmit(onSubmit)} loading={loading} />
    </View>
  );
}
