import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, ScrollView, Text, View } from 'react-native';
import { vehicleSchema, type VehicleForm as VehicleFormType } from '@/lib/validators';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import type { Vehicle } from '@/types';

interface VehicleFormProps {
  defaultValues?: Partial<Vehicle>;
  onSubmit: (data: VehicleFormType) => Promise<void>;
  loading?: boolean;
  submitLabel?: string;
  /** Gdy formularz jest już wewnątrz ScrollView rodzica */
  embedded?: boolean;
}

export function VehicleForm({
  defaultValues,
  onSubmit,
  loading,
  submitLabel = 'Zapisz pojazd',
  embedded = false,
}: VehicleFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<VehicleFormType>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      make: defaultValues?.make ?? '',
      model: defaultValues?.model ?? '',
      year: defaultValues?.year ?? new Date().getFullYear(),
      vin: defaultValues?.vin ?? '',
      license_plate: defaultValues?.license_plate ?? '',
      mileage: defaultValues?.mileage ?? 0,
      fuel_type: defaultValues?.fuel_type ?? '',
      engine_capacity: defaultValues?.engine_capacity ?? undefined,
      color: defaultValues?.color ?? '',
      notes: defaultValues?.notes ?? '',
    },
  });

  const onInvalid = (fieldErrors: typeof errors) => {
    const firstError = Object.values(fieldErrors)[0]?.message;
    Alert.alert(
      'Uzupełnij formularz',
      firstError ?? 'Sprawdź pola oznaczone na czerwono (marka, model, rok).'
    );
  };

  const content = (
    <>
      {Object.keys(errors).length > 0 && (
        <ErrorMessage message="Popraw zaznaczone pola przed zapisem." />
      )}
      <Input control={control} name="make" label="Marka *" placeholder="np. Toyota" />
      <Input control={control} name="model" label="Model *" placeholder="np. Corolla" />
      <Input control={control} name="year" label="Rok produkcji *" keyboardType="number-pad" />
      <Input
        control={control}
        name="vin"
        label="Numer VIN (opcjonalnie)"
        placeholder="17 znaków — zostaw puste jeśli brak"
        autoCapitalize="characters"
      />
      <Input control={control} name="license_plate" label="Numer rejestracyjny" />
      <Input control={control} name="mileage" label="Przebieg (km)" keyboardType="number-pad" />
      <Input control={control} name="fuel_type" label="Rodzaj paliwa" placeholder="benzyna, diesel..." />
      <Input control={control} name="engine_capacity" label="Pojemność silnika (L)" keyboardType="numeric" />
      <Input control={control} name="color" label="Kolor" />
      <Input control={control} name="notes" label="Notatki" multiline />
      <View className="mt-2 mb-8">
        <Button
          label={submitLabel}
          onPress={handleSubmit(onSubmit, onInvalid)}
          loading={loading}
        />
      </View>
    </>
  );

  if (embedded) {
    return <View>{content}</View>;
  }

  return (
    <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
      {content}
    </ScrollView>
  );
}
