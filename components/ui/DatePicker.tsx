import { useState } from 'react';
import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';
import { Platform, Pressable, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies, space } from '@/constants/theme';

interface DatePickerProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
}

function toISO(date: Date): string {
  return date.toISOString().split('T')[0];
}

function parseDate(value?: string): Date {
  if (!value) return new Date();
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export function DatePicker<T extends FieldValues>({ control, name, label }: DatePickerProps<T>) {
  const { theme } = useAppTheme();
  const [show, setShow] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={{ marginBottom: space[4] }}>
          <Text style={{ color: theme.textSecondary, marginBottom: space[1], fontFamily: fontFamilies.medium }}>
            {label}
          </Text>
          {Platform.OS === 'web' ? (
            <input
              type="date"
              value={value || toISO(new Date())}
              onChange={(e) => onChange(e.target.value)}
              style={{
                padding: 12,
                borderRadius: 12,
                border: `1.5px solid ${error ? theme.danger : theme.border}`,
                width: '100%',
                backgroundColor: theme.surfaceElevated,
                color: theme.textPrimary,
                fontFamily: fontFamilies.regular,
              }}
            />
          ) : (
            <>
              <Pressable
                onPress={() => setShow(true)}
                style={{
                  backgroundColor: theme.surfaceElevated,
                  borderWidth: 1.5,
                  borderColor: error ? theme.danger : theme.border,
                  borderRadius: 12,
                  paddingHorizontal: space[4],
                  paddingVertical: space[3],
                }}
              >
                <Text style={{ color: theme.textPrimary, fontFamily: fontFamilies.regular }}>
                  {value ? parseDate(value).toLocaleDateString('pl-PL') : 'Wybierz datę'}
                </Text>
              </Pressable>
              {show && (
                <DateTimePicker
                  value={parseDate(value)}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(_, date) => {
                    setShow(Platform.OS === 'ios');
                    if (date) onChange(toISO(date));
                  }}
                />
              )}
            </>
          )}
          {error && (
            <Text style={{ color: theme.danger, fontSize: 12, marginTop: space[1], fontFamily: fontFamilies.regular }}>
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}
