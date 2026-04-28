import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Insignia } from '../types';
import { Colors } from '../constants/colors';

interface InsigniaChipProps {
  insignia: Insignia;
  obtenida: boolean;
}

/**
 * Colores de acento según la competencia SEL de la insignia
 */
const COLORES_COMPETENCIA: Record<string, { fondo: string; texto: string; borde: string }> = {
  conciencia_emocional: {
    fondo: Colors.primaryLight,
    texto: Colors.primaryDark,
    borde: Colors.primary,
  },
  regulacion_emocional: {
    fondo: Colors.greenLight,
    texto: Colors.green,
    borde: Colors.green,
  },
  autonomia_emocional: {
    fondo: Colors.amberLight,
    texto: Colors.amber,
    borde: Colors.amber,
  },
  competencia_social: {
    fondo: Colors.orangeLight,
    texto: Colors.orange,
    borde: Colors.orange,
  },
  bienestar: {
    fondo: Colors.pinkLight,
    texto: Colors.pink,
    borde: Colors.pink,
  },
  general: {
    fondo: '#fff8e6',
    texto: '#b8860b',
    borde: '#e6c350',
  },
};

/**
 * Chip de insignia que muestra el logro obtenido o un misterio si no se ha desbloqueado
 * Bisquerra: el reconocimiento visual de logros refuerza la motivación y el sentido de competencia
 */
export default function InsigniaChip({ insignia, obtenida }: InsigniaChipProps) {
  const colores = COLORES_COMPETENCIA[insignia.competencia] ?? COLORES_COMPETENCIA.general;

  if (!obtenida) {
    return (
      <View style={styles.chipNoObtenida}>
        <Text style={styles.emojiApagado}>{insignia.emoji}</Text>
        <Text style={styles.textoMisterio}>???</Text>
      </View>
    );
  }

  return (
    <View style={[styles.chip, { backgroundColor: colores.fondo, borderColor: colores.borde }]}>
      <Text style={styles.emoji}>{insignia.emoji}</Text>
      <Text style={[styles.nombre, { color: colores.texto }]} numberOfLines={2}>
        {insignia.nombre}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    width: 88,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    margin: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  chipNoObtenida: {
    width: 88,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.border,
    backgroundColor: Colors.background,
    alignItems: 'center',
    margin: 6,
  },
  emoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  emojiApagado: {
    fontSize: 28,
    marginBottom: 6,
    opacity: 0.4,
  },
  nombre: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 14,
  },
  textoMisterio: {
    fontSize: 12,
    color: Colors.textTertiary,
    fontWeight: '700',
  },
});
