import { Text, View } from 'react-native';
import type { Insurance } from '@/types';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAppTheme } from '@/hooks/useAppTheme';
import { space, typography } from '@/constants/theme';
import { formatCurrency, formatDate } from '@/lib/utils';

interface InsuranceCardProps {
  insurance: Insurance;
}

export function InsuranceCard({ insurance }: InsuranceCardProps) {
  const { theme } = useAppTheme();

  return (
    <View
      style={{
        backgroundColor: theme.surface,
        borderRadius: 12,
        padding: space[4],
        marginBottom: space[3],
        borderWidth: 1,
        borderColor: theme.border,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space[2] }}>
        <Text style={{ ...typography.headingMd, color: theme.textPrimary }}>{insurance.insurance_type}</Text>
        <StatusBadge endDate={insurance.end_date} />
      </View>
      <Text style={{ ...typography.body, color: theme.textSecondary }}>{insurance.company}</Text>
      {insurance.policy_number && (
        <Text style={{ ...typography.bodySm, color: theme.textTertiary }}>Polisa: {insurance.policy_number}</Text>
      )}
      <Text style={{ ...typography.bodySm, color: theme.textTertiary, marginTop: space[2] }}>
        {formatDate(insurance.start_date)} — {formatDate(insurance.end_date)}
      </Text>
      {insurance.cost != null && (
        <Text style={{ ...typography.title, color: theme.accent, marginTop: space[1] }}>
          {formatCurrency(insurance.cost)}
        </Text>
      )}
    </View>
  );
}
