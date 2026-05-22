import { View, type ViewProps } from 'react-native';
import { HEADER_SIDE_WIDTH } from '@/constants/layout';

interface HeaderSideSlotProps extends ViewProps {
  align?: 'left' | 'right';
}

/** Stała szerokość przycisku w nagłówku — tytuł ekranu pozostaje na środku. */
export function HeaderSideSlot({ children, align = 'left', style, ...rest }: HeaderSideSlotProps) {
  return (
    <View
      style={[
        {
          width: HEADER_SIDE_WIDTH,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: align === 'right' ? 'flex-end' : 'flex-start',
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
