import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import type { Insignia } from '../types';
import { ColorPorCompetencia, ColorLightPorCompetencia, Colors } from '../constants/colors';

interface InsigniaChipProps {
  insignia: Insignia;
  obtenida: boolean;
  progreso?: number;
  requerido?: number;
}

export const InsigniaChip: React.FC<InsigniaChipProps> = ({ insignia, obtenida, progreso = 0, requerido = 1 }) => {
  const colorAcento = ColorPorCompetencia[insignia.competencia];
  const colorFondo = ColorLightPorCompetencia[insignia.competencia];
  const porcentajeProgreso = Math.min(Math.max((progreso / requerido) * 100, 0), 100);
  const anchoAnimado = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (obtenida) return;
    Animated.timing(anchoAnimado, {
      toValue: porcentajeProgreso,
      duration: 600,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [porcentajeProgreso, obtenida]);

  if (obtenida) {
    return (
      <View style={[styles.chip, { backgroundColor: colorFondo, borderColor: colorAcento }]}>
        <Text style={styles.emoji}>{insignia.emoji}</Text>
        <Text style={[styles.nombre, { color: colorAcento }]} numberOfLines={2}>
          {insignia.nombre}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.chip, styles.chipBloqueada]}>
      <View style={styles.progresoContenedor}>
        <Animated.View
          style={[
            styles.progresoBarraFondo,
            {
              backgroundColor: colorAcento,
              width: anchoAnimado.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
            },
          ]}
        />
      </View>
      <Text style={styles.emoji}>{insignia.emoji}</Text>
      <Text style={styles.nombreBloqueado} numberOfLines={2}>
        {insignia.nombre}
      </Text>
      <Text style={styles.progresoTexto}>
        {progreso}/{requerido}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    width: 90,
    height: 100,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 6,
    padding: 8,
  },
  chipBloqueada: {
    backgroundColor: Colors.background,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    justifyContent: 'space-between',
  },
  progresoContenedor: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: Colors.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  progresoBarraFondo: {
    height: '100%',
  },
  emoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  nombre: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 14,
  },
  nombreBloqueado: {
    fontSize: 11,
    color: Colors.textTertiary,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 14,
  },
  progresoTexto: {
    fontSize: 10,
    color: Colors.textTertiary,
    fontWeight: '600',
  },
});
