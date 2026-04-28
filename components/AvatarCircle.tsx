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
import { Colors } from '../constants/colors';

interface AvatarCircleProps {
  nivel: number;
  emoji: string;
}

/**
 * El color del borde cambia según el nivel, reflejando el progreso del usuario
 * Bisquerra: la retroalimentación visual refuerza la motivación y el sentido de logro
 */
const COLORES_NIVEL: Record<number, string> = {
  1: Colors.primary,
  2: Colors.green,
  3: Colors.amber,
  4: Colors.orange,
  5: Colors.pink,
};

/**
 * Componente de avatar del usuario con animación de pulso suave
 */
export default function AvatarCircle({ nivel, emoji }: AvatarCircleProps) {
  const nivelSeguro = Math.min(Math.max(nivel, 1), 5);
  const colorBorde = COLORES_NIVEL[nivelSeguro] ?? Colors.primary;

  // Animación de pulso suave con Reanimated 2
  const escala = useSharedValue(1);

  useEffect(() => {
    escala.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, // repetir indefinidamente
      false
    );
  }, [escala]);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: escala.value }],
  }));

  return (
    <View style={styles.contenedor}>
      <Animated.View
        style={[
          styles.circulo,
          { borderColor: colorBorde },
          estiloAnimado,
        ]}
      >
        <Text style={styles.emoji}>{emoji}</Text>
      </Animated.View>
      <View style={[styles.etiquetaNivel, { backgroundColor: colorBorde }]}>
        <Text style={styles.textoNivel}>Nivel {nivelSeguro}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
  },
  circulo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  emoji: {
    fontSize: 36,
  },
  etiquetaNivel: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  textoNivel: {
    color: Colors.surface,
    fontSize: 12,
    fontWeight: '700',
  },
});
