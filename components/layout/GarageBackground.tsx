import { ImageBackground, StyleSheet, View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';

const backgroundImage = require('@/assets/garage-background.png');

export function GarageBackground({ children }: { children: React.ReactNode }) {
  const { theme, isDark } = useAppTheme();

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFillObject, { backgroundColor: theme.background, zIndex: 0 }]}
      />
      {isDark ? (
        <ImageBackground
          source={backgroundImage}
          resizeMode="cover"
          style={[StyleSheet.absoluteFillObject, { zIndex: 1 }]}
          imageStyle={styles.image}
        />
      ) : null}
      <View style={[styles.content, { zIndex: 2 }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  image: {
    opacity: 0.45,
  },
  content: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
