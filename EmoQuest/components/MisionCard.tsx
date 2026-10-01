import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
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

// SDT: mostrar el XP potencial activa la motivacion extrinseca positiva
export const MisionCard: React.FC<MisionCardProps> = ({ mision, onPress, completada }) => {
  const colorAcento = ColorPorCompetencia[mision.competencia];
  const colorFondo = ColorLightPorCompetencia[mision.competencia];
  const xpMax = Math.max(...mision.opciones.map((o) => o.xpOtorgado), 0);

  const opacidad = useRef(new Animated.Value(0)).current;
  const traslado = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacidad, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.spring(traslado, { toValue: 0, damping: 14, stiffness: 120, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: opacidad, transform: [{ translateY: traslado }] }}>
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.82}
      >
        {/* Overlay de completada */}
        {completada && (
          <View style={[styles.overlay, { backgroundColor: colorFondo }]}>
            <Text style={[styles.overlayIcono, { color: colorAcento }]}>✅</Text>
            <Text style={[styles.overlayTexto, { color: colorAcento }]}>Completada · +{xpMax} XP</Text>
            <Text style={[styles.overlayToque, { color: colorAcento }]}>Toca para revisar</Text>
          </View>
        )}

        {/* Header strip */}
        <View style={[styles.headerStrip, { backgroundColor: colorAcento }]}>
          <View style={styles.competenciaBadge}>
            <Text style={styles.textoCompetencia}>{NOMBRE_COMPETENCIA[mision.competencia]}</Text>
          </View>
          <Text style={styles.headerXP}>+{xpMax} XP</Text>
        </View>

        {/* Content */}
        <View style={styles.contenido}>
          <Text style={styles.titulo}>{mision.titulo}</Text>
          <Text style={styles.descripcion} numberOfLines={2}>{mision.descripcion}</Text>
          <View style={styles.pie}>
            <Text style={styles.nivel}>Nivel {mision.nivel}</Text>
            <Text style={[styles.chevron, { color: colorAcento }]}>›</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    marginVertical: 6,
    marginHorizontal: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    opacity: 0.94,
    zIndex: 10,
  },
  overlayIcono: { fontSize: 36, fontWeight: '800' },
  overlayTexto: { fontSize: 14, fontWeight: '700', marginTop: 4 },
  overlayToque: { fontSize: 11, fontWeight: '600', marginTop: 6, opacity: 0.85 },

  headerStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  competenciaBadge: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  textoCompetencia: { fontSize: 11, fontWeight: '700', color: '#fff' },
  headerXP: { fontSize: 13, fontWeight: '800', color: 'rgba(255,255,255,0.95)' },

  contenido: { padding: 16 },
  titulo: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4, letterSpacing: -0.2 },
  descripcion: { fontSize: 13, color: Colors.textSecondary, marginBottom: 12, lineHeight: 19 },
  pie: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nivel: { fontSize: 12, color: Colors.textTertiary, fontWeight: '600' },
  chevron: { fontSize: 16, fontWeight: '800' },
});
