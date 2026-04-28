import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useGameStore } from '../../store/useGameStore';
import { MISIONES } from '../../data/misiones';
import { Colors } from '../../constants/colors';
import { CompetenciaSEL, Opcion } from '../../types';

/**
 * Colores por competencia SEL para el encabezado de la misión
 */
const COLORES_COMPETENCIA: Record<CompetenciaSEL, string> = {
  conciencia_emocional: Colors.primary,
  regulacion_emocional: Colors.green,
  autonomia_emocional: Colors.amber,
  competencia_social: Colors.orange,
  bienestar: Colors.pink,
};

const ETIQUETAS_COMPETENCIA: Record<CompetenciaSEL, string> = {
  conciencia_emocional: 'Conciencia emocional',
  regulacion_emocional: 'Regulación emocional',
  autonomia_emocional: 'Autonomía emocional',
  competencia_social: 'Competencia social',
  bienestar: 'Bienestar',
};

/**
 * Pantalla de misión activa
 * Presenta el escenario situacional y las opciones de respuesta
 * Bisquerra: el aprendizaje situacional es más efectivo que el teórico abstracto
 */
export default function MisionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const completarMision = useGameStore((s) => s.completarMision);
  const mision = MISIONES.find((m) => m.id === id);
  const [opcionSeleccionada, setOpcionSeleccionada] = useState<Opcion | null>(null);
  const [confirmada, setConfirmada] = useState(false);

  if (!mision) {
    return (
      <SafeAreaView style={styles.segura}>
        <View style={styles.errorContenedor}>
          <Text style={styles.errorTexto}>Misión no encontrada</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.botonVolver}>
            <Text style={styles.textoBotonVolver}>Volver</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const colorCompetencia = COLORES_COMPETENCIA[mision.competencia];

  const confirmarRespuesta = () => {
    if (!opcionSeleccionada) return;

    // Completar la misión en el store
    completarMision(mision.id, opcionSeleccionada.id);
    setConfirmada(true);

    // Determinar si se desbloqueó una insignia
    const insigniaId = mision.insigniaDesbloqueada;

    // Navegar a la pantalla de feedback
    router.push({
      pathname: '/feedback',
      params: {
        misionId: mision.id,
        opcionId: opcionSeleccionada.id,
        feedback: opcionSeleccionada.feedback,
        xpGanado: opcionSeleccionada.xpOtorgado,
        esOptima: opcionSeleccionada.esOptima ? '1' : '0',
        insigniaId: insigniaId ?? '',
      },
    });
  };

  return (
    <SafeAreaView style={styles.segura}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado con competencia y nivel */}
        <View style={[styles.encabezado, { backgroundColor: colorCompetencia + '20' }]}>
          <View style={[styles.etiquetaCompetencia, { backgroundColor: colorCompetencia }]}>
            <Text style={styles.textoCompetencia}>
              {ETIQUETAS_COMPETENCIA[mision.competencia]}
            </Text>
          </View>
          <Text style={styles.nivelTexto}>
            {'⭐'.repeat(mision.nivel)} Nivel {mision.nivel}
          </Text>
        </View>

        {/* Título */}
        <Text style={styles.titulo}>{mision.titulo}</Text>
        <Text style={styles.descripcion}>{mision.descripcion}</Text>

        {/* Escenario */}
        <View style={[styles.cajaEscenario, { borderColor: colorCompetencia }]}>
          <Text style={styles.tituloEscenario}>📖 Situación</Text>
          <Text style={styles.textoEscenario}>{mision.escenario}</Text>
        </View>

        {/* Opciones */}
        <Text style={styles.tituloOpciones}>¿Qué harías?</Text>
        {mision.opciones.map((opcion) => (
          <TouchableOpacity
            key={opcion.id}
            style={[
              styles.opcion,
              opcionSeleccionada?.id === opcion.id && {
                borderColor: colorCompetencia,
                backgroundColor: colorCompetencia + '15',
              },
            ]}
            onPress={() => setOpcionSeleccionada(opcion)}
            activeOpacity={0.75}
            disabled={confirmada}
          >
            <View style={styles.opcionFila}>
              <View
                style={[
                  styles.radioCirculo,
                  opcionSeleccionada?.id === opcion.id && {
                    backgroundColor: colorCompetencia,
                    borderColor: colorCompetencia,
                  },
                ]}
              />
              <Text style={styles.textoOpcion}>{opcion.texto}</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Botón confirmar */}
        <TouchableOpacity
          style={[
            styles.botonConfirmar,
            { backgroundColor: colorCompetencia },
            (!opcionSeleccionada || confirmada) && styles.botonDeshabilitado,
          ]}
          onPress={confirmarRespuesta}
          activeOpacity={0.8}
          disabled={!opcionSeleccionada || confirmada}
        >
          <Text style={styles.textoBotonConfirmar}>Confirmar respuesta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  segura: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  errorContenedor: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorTexto: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  botonVolver: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: Colors.primary,
    borderRadius: 12,
  },
  textoBotonVolver: {
    color: Colors.surface,
    fontWeight: '700',
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  etiquetaCompetencia: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
  },
  textoCompetencia: {
    color: Colors.surface,
    fontSize: 12,
    fontWeight: '700',
  },
  nivelTexto: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  titulo: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  descripcion: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  cajaEscenario: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  tituloEscenario: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  textoEscenario: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  tituloOpciones: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  opcion: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 10,
  },
  opcionFila: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  radioCirculo: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.border,
    marginTop: 1,
    flexShrink: 0,
  },
  textoOpcion: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  botonConfirmar: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  botonDeshabilitado: {
    opacity: 0.45,
  },
  textoBotonConfirmar: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '700',
  },
});
