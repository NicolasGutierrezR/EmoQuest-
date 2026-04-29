import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { ColorPorNivel, Colors } from '../constants/colors';

interface AvatarCircleProps {
  nivel: number;
  emoji: string;
}

// Octalysis CD2: el avatar visible refuerza la identidad del jugador y su progreso
export const AvatarCircle: React.FC<AvatarCircleProps> = ({ nivel, emoji }) => {
  const colorBorde = ColorPorNivel[nivel] ?? Colors.primary;
  const pulso = useSharedValue(1);

  useEffect(() => {
    // Animación de pulso suave (Reanimated 2)
    pulso.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 900, easing: Easing.inOut(Easing.ease) }),
        withTiming(1.0, { duration: 900, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: pulso.value }],
  }));

  return (
    <Animated.View
      style={[styles.contenedor, { borderColor: colorBorde }, estiloAnimado]}
    >
      <View style={styles.circuloInterior}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <View style={[styles.nivelBadge, { backgroundColor: colorBorde }]}>
        <Text style={styles.nivelTexto}>{nivel}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  circuloInterior: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 40,
  },
  nivelBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  nivelTexto: {
    color: Colors.surface,
    fontSize: 11,
    fontWeight: '700',
  },
});
