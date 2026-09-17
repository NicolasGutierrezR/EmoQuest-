import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { misiones } from '../../data/misiones';
import { ColorPorCompetencia, ColorLightPorCompetencia, Colors } from '../../constants/colors';
import type { Opcion } from '../../types';

const NOMBRE_COMPETENCIA: Record<string, string> = {
  conciencia_emocional: 'Conciencia emocional',
  regulacion_emocional: 'Regulación emocional',
  autonomia_emocional:  'Autonomía emocional',
  competencia_social:   'Competencia social',
  bienestar:            'Bienestar',
};

// SDT (Deci & Ryan): la autonomía en la elección refuerza la motivación intrínseca
export default function MisionActivaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const respuestasMisiones = useGameStore((s) => s.respuestasMisiones);

  const mision = misiones.find((m) => m.id === id);
  const [opcionSeleccionada, setOpcionSeleccionada] = useState<string | null>(
    () => respuestasMisiones[id ?? ''] ?? null
  );

  if (!mision) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.noEncontradaContenedor}>
          <Text style={styles.noEncontradaEmoji}>🔍</Text>
          <Text style={styles.noEncontradaTitulo}>Misión no encontrada</Text>
          <Text style={styles.noEncontradaTexto}>
            Es posible que el enlace sea incorrecto o que esta misión ya no exista.
          </Text>
          <TouchableOpacity style={styles.botonVolver} onPress={() => router.back()}>
            <Text style={styles.botonVolverTexto}>← Volver</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const colorAcento = ColorPorCompetencia[mision.competencia];
  const colorFondo = ColorLightPorCompetencia[mision.competencia];
  const yaCompletada = misionesCompletadas.includes(mision.id);
  const opcionElegida = yaCompletada
    ? mision.opciones.find((o) => o.id === opcionSeleccionada)
    : undefined;

  const handleConfirmar = () => {
    if (!opcionSeleccionada) return;
    router.push({
      pathname: '/feedback',
      params: { misionId: mision.id, opcionId: opcionSeleccionada },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen
        options={{
          headerTitle: mision.titulo,
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: colorAcento,
        }}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Badge de competencia y nivel */}
        <View style={styles.metaFila}>
          <View style={[styles.competenciaBadge, { backgroundColor: colorFondo }]}>
            <Text style={[styles.competenciaTex, { color: colorAcento }]}>
              {NOMBRE_COMPETENCIA[mision.competencia]}
            </Text>
          </View>
          <View style={styles.nivelBadge}>
            {'★'.repeat(Math.min(mision.nivel, 5)).padEnd(5, '☆').split('').map((s, i) => (
              <Text key={i} style={{ color: colorAcento, fontSize: 14 }}>{s}</Text>
            ))}
          </View>
        </View>

        {/* Escenario */}
        <View style={[styles.escenarioCard, { borderLeftColor: colorAcento }]}>
          <Text style={styles.escenarioLabel}>📍 Situación</Text>
          <Text style={styles.escenarioTexto}>{mision.escenario}</Text>
        </View>

        {/* Opciones */}
        <Text style={styles.instruccion}>
          {yaCompletada ? 'Tu respuesta:' : '¿Qué harías en esta situación?'}
        </Text>

        {mision.opciones.map((opcion) => (
          <OpcionItem
            key={opcion.id}
            opcion={opcion}
            seleccionada={opcionSeleccionada === opcion.id}
            deshabilitada={yaCompletada}
            colorAcento={colorAcento}
            colorFondo={colorFondo}
            onPress={() => setOpcionSeleccionada(opcion.id)}
          />
        ))}

        {/* Feedback de revisión (misión ya completada) */}
        {yaCompletada && opcionElegida && (
          <View style={[styles.feedbackCard, { backgroundColor: colorFondo, borderColor: colorAcento }]}>
            <Text style={[styles.feedbackLabel, { color: colorAcento }]}>
              {opcionElegida.esOptima ? '✨ Retroalimentación' : '💬 Retroalimentación'}
            </Text>
            <Text style={styles.feedbackTexto}>{opcionElegida.feedback}</Text>
          </View>
        )}

        {/* Botón de confirmar */}
        {!yaCompletada && (
          <TouchableOpacity
            style={[
              styles.botonConfirmar,
              { backgroundColor: opcionSeleccionada ? colorAcento : Colors.border },
            ]}
            onPress={handleConfirmar}
            disabled={!opcionSeleccionada}
          >
            <Text style={styles.botonTexto}>Confirmar respuesta</Text>
          </TouchableOpacity>
        )}

        {yaCompletada && (
          <Text style={styles.completadaTexto}>
            ℹ️ Ya completaste esta misión anteriormente.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

interface OpcionItemProps {
  opcion: Opcion;
  seleccionada: boolean;
  deshabilitada: boolean;
  colorAcento: string;
  colorFondo: string;
  onPress: () => void;
}

const OpcionItem: React.FC<OpcionItemProps> = ({
  opcion,
  seleccionada,
  deshabilitada,
  colorAcento,
  colorFondo,
  onPress,
}) => {
  const escala = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    if (deshabilitada) return;
    Animated.sequence([
      Animated.spring(escala, { toValue: 0.97, damping: 10, stiffness: 300, useNativeDriver: true }),
      Animated.spring(escala, { toValue: 1, damping: 10, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8} disabled={deshabilitada}>
      <Animated.View
        style={[
          styles.opcionCard,
          seleccionada && { borderColor: colorAcento, backgroundColor: colorFondo },
          { transform: [{ scale: escala }] },
        ]}
      >
        <View style={[styles.radio, seleccionada && { borderColor: colorAcento }]}>
          {seleccionada && <View style={[styles.radioDentro, { backgroundColor: colorAcento }]} />}
        </View>
        <Text style={[styles.opcionTexto, seleccionada && { color: Colors.textPrimary }]}>
          {opcion.texto}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  noEncontradaContenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  noEncontradaEmoji: { fontSize: 56, marginBottom: 16 },
  noEncontradaTitulo: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8 },
  noEncontradaTexto: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  botonVolver: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  botonVolverTexto: { color: Colors.surface, fontWeight: '700', fontSize: 15 },
  metaFila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  competenciaBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  competenciaTex: {
    fontSize: 12,
    fontWeight: '600',
  },
  nivelBadge: {
    flexDirection: 'row',
  },
  escenarioCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },
  escenarioLabel: {
    fontSize: 12,
    color: Colors.textTertiary,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  escenarioTexto: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  instruccion: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  opcionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    marginRight: 12,
    marginTop: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  radioDentro: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  opcionTexto: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  feedbackCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    marginTop: 8,
    marginBottom: 8,
  },
  feedbackLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  feedbackTexto: {
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  botonConfirmar: {
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  botonTexto: {
    color: Colors.surface,
    fontWeight: '700',
    fontSize: 16,
  },
  completadaTexto: {
    textAlign: 'center',
    marginTop: 12,
    color: Colors.textTertiary,
    fontSize: 13,
  },
});
