import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { View } from 'react-native';
import { inspectionSchema, type InspectionForm as InspectionFormType } from '@/lib/validators';
import { Input } from '@/components/ui/Input';
import { DatePicker } from '@/components/ui/DatePicker';
import { Button } from '@/components/ui/Button';

interface InspectionFormProps {
  onSubmit: (data: InspectionFormType) => Promise<void>;
  loading?: boolean;
}

export function InspectionForm({ onSubmit, loading }: InspectionFormProps) {
  const { control, handleSubmit } = useForm<InspectionFormType>({
    resolver: zodResolver(inspectionSchema),
    defaultValues: {
      inspection_date: new Date().toISOString().split('T')[0],
      expiry_date: '',
      result: 'Pozytywny',
    },
  });

  return (
    <View>
      <DatePicker control={control} name="inspection_date" label="Data przeglądu *" />
      <DatePicker control={control} name="expiry_date" label="Ważny do *" />
      <Input control={control} name="mileage_at_inspection" label="Przebieg (km)" keyboardType="number-pad" />
      <Input control={control} name="result" label="Wynik" placeholder="Pozytywny / Negatywny" />
      <Input control={control} name="station_name" label="Stacja kontroli" />
      <Input control={control} name="cost" label="Koszt" keyboardType="numeric" />
      <Input control={control} name="notes" label="Notatki" multiline />
      <Button label="Zapisz przegląd" onPress={handleSubmit(onSubmit)} loading={loading} />
    </View>
  );
}
