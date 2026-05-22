import { ScrollView, type ScrollViewProps } from 'react-native';
import { PageContent } from '@/components/layout/PageContent';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { ContentWidthVariant } from '@/constants/layout';

interface PageScrollProps extends ScrollViewProps {
  variant?: ContentWidthVariant;
}

/**
 * ScrollView z wyśrodkowaną treścią — działa na mobile i szerokim web
 * (contentContainerStyle.alignItems + wewnętrzny PageContent).
 */
export function PageScroll({ children, variant = 'default', contentContainerStyle, ...rest }: PageScrollProps) {
  const { scrollContainerStyle } = useResponsiveLayout(variant);

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[scrollContainerStyle, contentContainerStyle]}
      {...rest}
    >
      <PageContent variant={variant}>{children}</PageContent>
    </ScrollView>
  );
}
