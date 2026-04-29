import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';

interface XPBarProps {
  xpActual: number;
  xpMaximo: number;
  nivel: number;
}

// Octalysis CD2: la barra de progreso animada hace el avance tangible y motivador
export const XPBar: React.FC<XPBarProps> = ({ xpActual, xpMaximo, nivel }) => {
  const progreso = useSharedValue(0);
  const porcentaje = Math.min(xpActual / xpMaximo, 1);
  const xpRestante = Math.max(xpMaximo - xpActual, 0);

  useEffect(() => {
    progreso.value = withTiming(porcentaje, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [porcentaje]);

  const barraAnimada = useAnimatedStyle(() => ({
    width: `${progreso.value * 100}%`,
  }));

  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <View style={styles.nivelBadge}>
          <Text style={styles.nivelTexto}>Nv. {nivel}</Text>
        </View>
        <Text style={styles.xpRestante}>{xpRestante} XP para el siguiente nivel</Text>
      </View>
      <View style={styles.barraFondo}>
        <Animated.View style={[styles.barraRelleno, barraAnimada]} />
      </View>
      <Text style={styles.xpTexto}>{xpActual} / {xpMaximo} XP</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    width: '100%',
    paddingVertical: 8,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    justifyContent: 'space-between',
  },
  nivelBadge: {
    backgroundColor: Colors.primaryDark,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  nivelTexto: {
    color: Colors.surface,
    fontWeight: '700',
    fontSize: 12,
  },
  xpRestante: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  barraFondo: {
    height: 12,
    backgroundColor: Colors.border,
    borderRadius: 8,
    overflow: 'hidden',
  },
  barraRelleno: {
    height: '100%',
    borderRadius: 8,
    // Degradado simulado con color sólido (primary → primaryDark)
    backgroundColor: Colors.primary,
  },
  xpTexto: {
    color: Colors.textTertiary,
    fontSize: 11,
    marginTop: 4,
    textAlign: 'right',
  },
});
