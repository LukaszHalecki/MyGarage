import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';
import { Text, TextInput, View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { fontFamilies } from '@/constants/theme';

interface InputProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'number-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  multiline?: boolean;
}

export function Input<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  secureTextEntry,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  multiline = false,
}: InputProps<T>) {
  const { theme } = useAppTheme();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ color: theme.textSecondary, marginBottom: 4, fontFamily: fontFamilies.medium }}>
            {label}
          </Text>
          <TextInput
            style={{
              fontFamily: fontFamilies.regular,
              borderWidth: 1.5,
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              color: theme.textPrimary,
              backgroundColor: theme.surfaceElevated,
              borderColor: error ? theme.danger : theme.border,
              minHeight: multiline ? 100 : undefined,
              textAlignVertical: multiline ? 'top' : 'center',
            }}
            placeholder={placeholder}
            placeholderTextColor={theme.textTertiary}
            value={value?.toString() ?? ''}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            multiline={multiline}
          />
          {error && (
            <Text style={{ color: theme.danger, fontSize: 12, marginTop: 4, fontFamily: fontFamilies.regular }}>
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}
