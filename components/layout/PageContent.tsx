import { View, type ViewProps } from 'react-native';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { ContentWidthVariant } from '@/constants/layout';

interface PageContentProps extends ViewProps {
  variant?: ContentWidthVariant;
}

/** Kolumna treści: pełna szerokość na tablecie+, max-width tylko na telefonie. */
export function PageContent({ children, variant = 'default', style, ...rest }: PageContentProps) {
  const { contentFrameStyle } = useResponsiveLayout(variant);

  return (
    <View style={[contentFrameStyle, style]} {...rest}>
      {children}
    </View>
  );
}
