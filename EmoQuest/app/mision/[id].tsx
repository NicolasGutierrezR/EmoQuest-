import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { misiones } from '../../data/misiones';
import { ColorPorCompetencia, ColorLightPorCompetencia, Colors } from '../../constants/colors';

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

  const mision = misiones.find((m) => m.id === id);
  const [opcionSeleccionada, setOpcionSeleccionada] = useState<string | null>(null);

  if (!mision) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.errorTexto}>Misión no encontrada.</Text>
      </SafeAreaView>
    );
  }

  const colorAcento = ColorPorCompetencia[mision.competencia];
  const colorFondo = ColorLightPorCompetencia[mision.competencia];
  const yaCompletada = misionesCompletadas.includes(mision.id);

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
            {'★'.repeat(mision.nivel).padEnd(5, '☆').split('').map((s, i) => (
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
        <Text style={styles.instruccion}>¿Qué harías en esta situación?</Text>

        {mision.opciones.map((opcion) => {
          const seleccionada = opcionSeleccionada === opcion.id;
          return (
            <TouchableOpacity
              key={opcion.id}
              style={[
                styles.opcionCard,
                seleccionada && {
                  borderColor: colorAcento,
                  backgroundColor: colorFondo,
                },
              ]}
              onPress={() => !yaCompletada && setOpcionSeleccionada(opcion.id)}
              activeOpacity={0.8}
            >
              <View style={[styles.radio, seleccionada && { borderColor: colorAcento }]}>
                {seleccionada && (
                  <View style={[styles.radioDentro, { backgroundColor: colorAcento }]} />
                )}
              </View>
              <Text style={[styles.opcionTexto, seleccionada && { color: Colors.textPrimary }]}>
                {opcion.texto}
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* Botón de confirmar */}
        <TouchableOpacity
          style={[
            styles.botonConfirmar,
            { backgroundColor: opcionSeleccionada ? colorAcento : Colors.border },
          ]}
          onPress={handleConfirmar}
          disabled={!opcionSeleccionada}
        >
          <Text style={styles.botonTexto}>
            {yaCompletada ? 'Misión completada' : 'Confirmar respuesta'}
          </Text>
        </TouchableOpacity>

        {yaCompletada && (
          <Text style={styles.completadaTexto}>
            ℹ️ Ya completaste esta misión anteriormente.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  errorTexto: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  },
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
