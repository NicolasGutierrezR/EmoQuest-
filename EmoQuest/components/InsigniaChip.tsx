import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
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

  const porcentajeProgreso = Math.min((progreso / requerido) * 100, 100);

  return (
    <View style={[styles.chip, styles.chipBloqueada]}>
      <View style={styles.progresoContenedor}>
        <View
          style={[
            styles.progresoBarraFondo,
            { width: `${porcentajeProgreso}%`, backgroundColor: colorAcento },
          ]}
        />
      </View>
      <Text style={styles.emoji}>{insignia.emoji}</Text>
      <Text style={styles.progresoTexto}>
        {progreso}/{requerido}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    width: 90,
    height: 90,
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
    fontSize: 12,
    color: Colors.textTertiary,
    fontWeight: '500',
  },
  progresoTexto: {
    fontSize: 10,
    color: Colors.textTertiary,
    fontWeight: '600',
  },
});
