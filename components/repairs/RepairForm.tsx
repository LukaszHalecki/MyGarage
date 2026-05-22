import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { View } from 'react-native';
import { repairSchema, type RepairForm as RepairFormType } from '@/lib/validators';
import { Input } from '@/components/ui/Input';
import { DatePicker } from '@/components/ui/DatePicker';
import { Button } from '@/components/ui/Button';

interface RepairFormProps {
  onSubmit: (data: RepairFormType) => Promise<void>;
  loading?: boolean;
}

export function RepairForm({ onSubmit, loading }: RepairFormProps) {
  const { control, handleSubmit } = useForm<RepairFormType>({
    resolver: zodResolver(repairSchema),
    defaultValues: {
      title: '',
      description: '',
      repair_date: new Date().toISOString().split('T')[0],
      currency: 'PLN',
    },
  });

  return (
    <View>
      <Input control={control} name="title" label="Tytuł naprawy *" placeholder="np. Wymiana opon" />
      <Input control={control} name="description" label="Opis" multiline />
      <DatePicker control={control} name="repair_date" label="Data naprawy *" />
      <Input control={control} name="mileage_at_repair" label="Przebieg przy naprawie (km)" keyboardType="number-pad" />
      <Input control={control} name="cost" label="Koszt" keyboardType="numeric" />
      <Input control={control} name="workshop_name" label="Warsztat" />
      <Button label="Dodaj naprawę" onPress={handleSubmit(onSubmit)} loading={loading} />
    </View>
  );
}
