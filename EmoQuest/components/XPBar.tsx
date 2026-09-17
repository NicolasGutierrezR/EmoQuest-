import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Colors } from '../constants/colors';

interface XPBarProps {
  xpActual: number;
  xpMaximo: number;
  nivel: number;
  esNivelMaximo?: boolean;
}

// Octalysis CD2: la barra de progreso animada hace el avance tangible y motivador
export const XPBar: React.FC<XPBarProps> = ({ xpActual, xpMaximo, nivel, esNivelMaximo = false }) => {
  const progreso = useRef(new Animated.Value(0)).current;
  const porcentaje = esNivelMaximo ? 1 : Math.min(xpActual / xpMaximo, 1);
  const xpRestante = Math.max(xpMaximo - xpActual, 0);

  useEffect(() => {
    Animated.timing(progreso, {
      toValue: porcentaje,
      duration: 900,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [porcentaje]);

  const barraAnimada = {
    width: progreso.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <View style={styles.nivelBadge}>
          <Text style={styles.nivelTexto}>Nv. {nivel}</Text>
        </View>
        <Text style={styles.xpRestante}>
          {esNivelMaximo ? 'Nivel máximo' : `${xpRestante} XP para subir`}
        </Text>
      </View>
      <View style={styles.barraFondo}>
        <Animated.View style={[styles.barraRelleno, barraAnimada]}>
          <View style={styles.barraShimmer} />
        </Animated.View>
      </View>
      <Text style={styles.xpTexto}>
        {esNivelMaximo ? '¡Nivel máximo alcanzado! 🏆' : `${xpActual} / ${xpMaximo} XP`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: { width: '100%', paddingVertical: 6 },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  nivelBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 3,
  },
  nivelTexto: { color: Colors.surface, fontWeight: '800', fontSize: 12 },
  xpRestante: { color: Colors.textTertiary, fontSize: 12, fontWeight: '500' },
  barraFondo: {
    height: 14,
    backgroundColor: Colors.border,
    borderRadius: 100,
    overflow: 'hidden',
  },
  barraRelleno: {
    height: '100%',
    borderRadius: 100,
    backgroundColor: Colors.primary,
    overflow: 'hidden',
  },
  barraShimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 100,
  },
  xpTexto: { color: Colors.textTertiary, fontSize: 11, marginTop: 5, textAlign: 'right', fontWeight: '500' },
});
