import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Mision } from '../types';
import { ColorPorCompetencia, ColorLightPorCompetencia, Colors } from '../constants/colors';

interface MisionCardProps {
  mision: Mision;
  onPress: () => void;
  completada: boolean;
}

const NOMBRE_COMPETENCIA: Record<string, string> = {
  conciencia_emocional: 'Conciencia emocional',
  regulacion_emocional: 'Regulación emocional',
  autonomia_emocional:  'Autonomía emocional',
  competencia_social:   'Competencia social',
  bienestar:            'Bienestar',
};

// SDT (Deci & Ryan): mostrar el XP potencial activa la motivación extrínseca positiva
export const MisionCard: React.FC<MisionCardProps> = ({ mision, onPress, completada }) => {
  const colorAcento = ColorPorCompetencia[mision.competencia];
  const colorFondo = ColorLightPorCompetencia[mision.competencia];
  const xpMax = Math.max(...mision.opciones.map((o) => o.xpOtorgado));

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: colorAcento }]}
      onPress={onPress}
      disabled={completada}
      activeOpacity={0.8}
    >
      {/* Overlay de misión completada */}
      {completada && (
        <View style={[styles.overlay, { backgroundColor: colorFondo }]}>
          <Text style={[styles.overlayIcono, { color: colorAcento }]}>✓</Text>
          <Text style={[styles.overlayTexto, { color: colorAcento }]}>
            Completada · {xpMax} XP
          </Text>
        </View>
      )}

      <View style={[styles.badgeCompetencia, { backgroundColor: colorFondo }]}>
        <Text style={[styles.textoCompetencia, { color: colorAcento }]}>
          {NOMBRE_COMPETENCIA[mision.competencia]}
        </Text>
      </View>

      <Text style={styles.titulo}>{mision.titulo}</Text>
      <Text style={styles.descripcion} numberOfLines={2}>
        {mision.descripcion}
      </Text>

      <View style={styles.pie}>
        <Text style={styles.nivel}>Nivel {mision.nivel}</Text>
        <Text style={[styles.xp, { color: colorAcento }]}>
          Hasta {xpMax} XP
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    opacity: 0.92,
    zIndex: 10,
  },
  overlayIcono: {
    fontSize: 32,
    fontWeight: '700',
  },
  overlayTexto: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  badgeCompetencia: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
  },
  textoCompetencia: {
    fontSize: 11,
    fontWeight: '600',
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
    marginBottom: 12,
    lineHeight: 18,
  },
  pie: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nivel: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  xp: {
    fontSize: 13,
    fontWeight: '700',
  },
});
