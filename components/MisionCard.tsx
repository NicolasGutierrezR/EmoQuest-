import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Mision, CompetenciaSEL } from '../types';
import { Colors } from '../constants/colors';

interface MisionCardProps {
  mision: Mision;
  onPress: () => void;
  completada: boolean;
}

/**
 * Colores de acento según la competencia SEL de la misión
 * Bisquerra: la codificación visual por competencia facilita la navegación y el aprendizaje
 */
const COLORES_COMPETENCIA: Record<CompetenciaSEL, { fondo: string; acento: string }> = {
  conciencia_emocional: { fondo: Colors.primaryLight, acento: Colors.primary },
  regulacion_emocional: { fondo: Colors.greenLight, acento: Colors.green },
  autonomia_emocional: { fondo: Colors.amberLight, acento: Colors.amber },
  competencia_social: { fondo: Colors.orangeLight, acento: Colors.orange },
  bienestar: { fondo: Colors.pinkLight, acento: Colors.pink },
};

const ETIQUETAS_COMPETENCIA: Record<CompetenciaSEL, string> = {
  conciencia_emocional: 'Conciencia emocional',
  regulacion_emocional: 'Regulación emocional',
  autonomia_emocional: 'Autonomía emocional',
  competencia_social: 'Competencia social',
  bienestar: 'Bienestar',
};

const ESTRELLAS_NIVEL: Record<number, string> = {
  1: '⭐',
  2: '⭐⭐',
  3: '⭐⭐⭐',
  4: '⭐⭐⭐⭐',
  5: '⭐⭐⭐⭐⭐',
};

/**
 * Card de misión con indicador visual de competencia SEL y estado de completitud
 */
export default function MisionCard({ mision, onPress, completada }: MisionCardProps) {
  const colores = COLORES_COMPETENCIA[mision.competencia];

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colores.fondo, borderColor: colores.acento }]}
      onPress={onPress}
      activeOpacity={completada ? 1 : 0.75}
      disabled={completada}
    >
      {/* Encabezado de la card */}
      <View style={styles.encabezado}>
        <View style={[styles.etiquetaCompetencia, { backgroundColor: colores.acento }]}>
          <Text style={styles.textoEtiqueta}>
            {ETIQUETAS_COMPETENCIA[mision.competencia]}
          </Text>
        </View>
        <Text style={styles.estrellas}>
          {ESTRELLAS_NIVEL[mision.nivel] ?? '⭐'}
        </Text>
      </View>

      {/* Contenido */}
      <Text style={styles.titulo}>{mision.titulo}</Text>
      <Text style={styles.descripcion} numberOfLines={2}>
        {mision.descripcion}
      </Text>

      {/* Overlay de completada */}
      {completada && (
        <View style={[styles.overlayCompletada, { backgroundColor: colores.acento + 'CC' }]}>
          <Text style={styles.textoCompletada}>✓ Completada</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  etiquetaCompetencia: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  textoEtiqueta: {
    color: Colors.surface,
    fontSize: 11,
    fontWeight: '700',
  },
  estrellas: {
    fontSize: 13,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  descripcion: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  overlayCompletada: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoCompletada: {
    color: Colors.surface,
    fontSize: 18,
    fontWeight: '700',
  },
});
