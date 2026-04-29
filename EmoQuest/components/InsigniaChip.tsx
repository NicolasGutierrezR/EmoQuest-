import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Insignia } from '../types';
import { ColorPorCompetencia, ColorLightPorCompetencia, Colors } from '../constants/colors';

interface InsigniaChipProps {
  insignia: Insignia;
  obtenida: boolean;
}

// Octalysis CD6: las insignias actúan como símbolos de estatus y logro
export const InsigniaChip: React.FC<InsigniaChipProps> = ({ insignia, obtenida }) => {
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

  // No obtenida: gris con borde punteado, nombre oculto
  return (
    <View style={[styles.chip, styles.chipBloqueada]}>
      <Text style={styles.emoji}>{insignia.emoji}</Text>
      <Text style={styles.nombreBloqueado}>???</Text>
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
});
