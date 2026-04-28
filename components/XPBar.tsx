import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent } from 'react-native';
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

/**
 * Barra de experiencia animada con degradado de color
 * Bisquerra: la visualización del progreso refuerza la motivación intrínseca
 */
export default function XPBar({ xpActual, xpMaximo, nivel }: XPBarProps) {
  const progreso = useSharedValue(0);
  const [anchoBarra, setAnchoBarra] = useState(0);

  // Calcula el porcentaje de progreso dentro del nivel actual
  const porcentaje = Math.min(xpActual / Math.max(xpMaximo, 1), 1);

  useEffect(() => {
    // Animación de llenado suave al ganar XP
    progreso.value = withTiming(porcentaje, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [porcentaje, progreso]);

  const estiloBarraRelleno = useAnimatedStyle(() => ({
    // Usar valores numéricos (píxeles) para compatibilidad con Reanimated 2
    width: progreso.value * anchoBarra,
  }));

  const xpRestante = Math.max(xpMaximo - xpActual, 0);

  const onLayout = (e: LayoutChangeEvent) => {
    setAnchoBarra(e.nativeEvent.layout.width);
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.filaSuperior}>
        <View style={[styles.etiquetaNivel, { backgroundColor: Colors.primary }]}>
          <Text style={styles.textoNivel}>Nv. {nivel}</Text>
        </View>
        <Text style={styles.textoXP}>
          {xpActual} / {xpMaximo} XP
        </Text>
      </View>
      <View style={styles.barraFondo} onLayout={onLayout}>
        <Animated.View style={[styles.barraRelleno, estiloBarraRelleno]} />
      </View>
      <Text style={styles.textoRestante}>{xpRestante} XP para el siguiente nivel</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: '100%',
  },
  filaSuperior: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  etiquetaNivel: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  textoNivel: {
    color: Colors.surface,
    fontSize: 12,
    fontWeight: '700',
  },
  textoXP: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  barraFondo: {
    height: 12,
    backgroundColor: Colors.primaryLight,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barraRelleno: {
    height: '100%',
    borderRadius: 6,
    // Degradado simulado con color sólido (el gradiente real requiere librería adicional)
    backgroundColor: Colors.primary,
  },
  textoRestante: {
    marginTop: 4,
    fontSize: 11,
    color: Colors.textTertiary,
    textAlign: 'right',
  },
});
