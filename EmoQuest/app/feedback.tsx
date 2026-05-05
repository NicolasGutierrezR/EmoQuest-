import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../store/useGameStore';
import { misiones } from '../data/misiones';
import { insignias } from '../data/insignias';
import { Colors, ColorPorCompetencia, ColorLightPorCompetencia } from '../constants/colors';

// Bisquerra: la retroalimentación post-misión cierra el ciclo de aprendizaje emocional
export default function FeedbackScreen() {
  const { misionId, opcionId } = useLocalSearchParams<{
    misionId: string;
    opcionId: string;
  }>();
  const router = useRouter();
  const completarMision = useGameStore((s) => s.completarMision);
  const insigniasObtenidas = useGameStore((s) => s.insigniasObtenidas);
  const misionesCompletadasAntes = useRef(
    useGameStore.getState().misionesCompletadas.slice()
  );

  const mision = misiones.find((m) => m.id === misionId);
  const opcion = mision?.opciones.find((o) => o.id === opcionId);

  // Animaciones de entrada
  const escalaCard = useRef(new Animated.Value(0.85)).current;
  const opacidadCard = useRef(new Animated.Value(0)).current;
  const escalaXP = useRef(new Animated.Value(0.5)).current;
  const opacidadXP = useRef(new Animated.Value(0)).current;
  const escalaInsignia = useRef(new Animated.Value(0)).current;
  const opacidadInsignia = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!mision || !opcion) return;

    // Completar la misión en el store (solo si no estaba completada antes)
    const yaCompletada = misionesCompletadasAntes.current.includes(misionId ?? '');
    if (!yaCompletada && misionId && opcionId) {
      completarMision(misionId, opcionId);
    }

    // Animaciones secuenciales de entrada
    Animated.parallel([
      Animated.spring(escalaCard, { toValue: 1, damping: 12, stiffness: 100, useNativeDriver: true }),
      Animated.timing(opacidadCard, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();

    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.spring(escalaXP, { toValue: 1, damping: 8, useNativeDriver: true }),
        Animated.timing(opacidadXP, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]),
    ]).start();

    if (mision.insigniaDesbloqueada) {
      Animated.sequence([
        Animated.delay(600),
        Animated.parallel([
          Animated.spring(escalaInsignia, { toValue: 1, damping: 8, useNativeDriver: true }),
          Animated.timing(opacidadInsignia, { toValue: 1, duration: 300, useNativeDriver: true }),
        ]),
      ]).start();
    }
  }, []);

  const estiloCard = {
    transform: [{ scale: escalaCard }],
    opacity: opacidadCard,
  };

  const estiloXP = {
    transform: [{ scale: escalaXP }],
    opacity: opacidadXP,
  };

  const estiloInsignia = {
    transform: [{ scale: escalaInsignia }],
    opacity: opacidadInsignia,
  };

  if (!mision || !opcion) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.errorTexto}>No se encontró la información de la misión.</Text>
      </SafeAreaView>
    );
  }

  const colorAcento = ColorPorCompetencia[mision.competencia];
  const colorFondo = ColorLightPorCompetencia[mision.competencia];

  // Verificar si se desbloqueó la insignia de esta misión
  const insigniaDesbloqueada = mision.insigniaDesbloqueada
    ? insignias.find((i) => i.id === mision.insigniaDesbloqueada)
    : null;
  const insigniaObtenida =
    insigniaDesbloqueada &&
    insigniasObtenidas.includes(insigniaDesbloqueada.id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Icono de resultado */}
        <View style={styles.iconoContenedor}>
          <Text style={styles.icono}>{opcion.esOptima ? '🌟' : opcion.xpOtorgado >= 25 ? '✅' : '💡'}</Text>
        </View>

        {/* Tarjeta de feedback */}
        <Animated.View style={[styles.feedbackCard, { borderLeftColor: colorAcento }, estiloCard]}>
          <Text style={styles.feedbackLabel}>Tu respuesta</Text>
          <Text style={styles.opcionElegida}>{opcion.texto}</Text>

          <View style={styles.separador} />

          <Text style={styles.feedbackLabel}>Reflexión teórica</Text>
          {/* Bisquerra: la retroalimentación reflexiva conecta la vivencia con el conocimiento */}
          <Text style={styles.feedbackTexto}>{opcion.feedback}</Text>
        </Animated.View>

        {/* XP ganado */}
        <Animated.View style={[styles.xpCard, { backgroundColor: colorFondo }, estiloXP]}>
          <Text style={[styles.xpNumero, { color: colorAcento }]}>+{opcion.xpOtorgado} XP</Text>
          <Text style={styles.xpLabel}>
            {opcion.esOptima ? '¡Respuesta óptima!' : opcion.xpOtorgado >= 25 ? 'Buena respuesta' : 'Sigue creciendo'}
          </Text>
        </Animated.View>

        {/* Insignia desbloqueada */}
        {insigniaDesbloqueada && insigniaObtenida && (
          <Animated.View style={[styles.insigniaCard, estiloInsignia]}>
            <Text style={styles.insigniaEmoji}>{insigniaDesbloqueada.emoji}</Text>
            <Text style={styles.insigniaTitulo}>¡Insignia desbloqueada!</Text>
            <Text style={[styles.insigniaNombre, { color: colorAcento }]}>
              {insigniaDesbloqueada.nombre}
            </Text>
            <Text style={styles.insigniaDesc}>{insigniaDesbloqueada.descripcion}</Text>
          </Animated.View>
        )}

        {/* Botón de volver */}
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: colorAcento }]}
          onPress={() => router.push('/misiones')}
        >
          <Text style={styles.botonTexto}>Volver a misiones</Text>
        </TouchableOpacity>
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
    alignItems: 'center',
  },
  errorTexto: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  },
  iconoContenedor: {
    marginBottom: 16,
  },
  icono: {
    fontSize: 56,
    textAlign: 'center',
  },
  feedbackCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    width: '100%',
    borderLeftWidth: 4,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  feedbackLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  opcionElegida: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '600',
    lineHeight: 22,
    marginBottom: 14,
  },
  separador: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 14,
  },
  feedbackTexto: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  xpCard: {
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  xpNumero: {
    fontSize: 40,
    fontWeight: '900',
  },
  xpLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '600',
  },
  insigniaCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  insigniaEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  insigniaTitulo: {
    fontSize: 13,
    color: Colors.textTertiary,
    fontWeight: '600',
    marginBottom: 4,
  },
  insigniaNombre: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  insigniaDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  boton: {
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
  },
  botonTexto: {
    color: Colors.surface,
    fontWeight: '700',
    fontSize: 16,
  },
});
