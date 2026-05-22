import { useMemo } from 'react';
import { useWindowDimensions, type ViewStyle } from 'react-native';
import { layout, type ContentWidthVariant } from '@/constants/layout';
import { space } from '@/constants/theme';

export function useResponsiveLayout(variant: ContentWidthVariant = 'default') {
  const { width: screenWidth } = useWindowDimensions();

  return useMemo(() => {
    const isWide = screenWidth >= layout.breakpoints.tablet;
    const isDesktop = screenWidth >= layout.breakpoints.desktop;
    /** Na tablecie i desktopie treść na pełną szerokość; max-width tylko na wąskim telefonie. */
    const isFullWidth = isWide;
    const maxContentCap = layout.maxContentWidth[variant];
    const paddingHorizontal = isDesktop ? space[8] : isWide ? space[6] : space[5];
    const contentInset = isFullWidth ? 0 : Math.max(0, (screenWidth - maxContentCap) / 2);

    const contentFrameStyle: ViewStyle = isFullWidth
      ? {
          width: '100%',
          paddingHorizontal,
        }
      : {
          width: '100%',
          maxWidth: maxContentCap,
          paddingHorizontal,
          alignSelf: 'center',
        };

    const scrollContainerStyle: ViewStyle = {
      flexGrow: 1,
      width: '100%',
      alignItems: isFullWidth ? ('stretch' as const) : ('center' as const),
      paddingBottom: space[12],
    };

    const screenCenterStyle: ViewStyle = isFullWidth
      ? { flex: 1, width: '100%' }
      : { flex: 1, width: '100%', alignItems: 'center' as const };

    const gridGap = layout.gridGap;
    const contentWidth = screenWidth - paddingHorizontal * 2;
    const gridColumns = isFullWidth
      ? Math.max(
          2,
          Math.min(
            layout.gridMaxColumns,
            Math.floor((contentWidth + gridGap) / (layout.cardMinWidth + gridGap))
          )
        )
      : 1;

    const gridColumnWrapperStyle: ViewStyle | undefined =
      gridColumns > 1 ? { gap: gridGap, marginBottom: gridGap } : undefined;

    return {
      screenWidth,
      isWide,
      isDesktop,
      isFullWidth,
      maxWidth: isFullWidth ? screenWidth : maxContentCap,
      paddingHorizontal,
      contentInset,
      contentFrameStyle,
      scrollContainerStyle,
      screenCenterStyle,
      gridColumns,
      gridGap,
      gridColumnWrapperStyle,
    };
  }, [screenWidth, variant]);
}
