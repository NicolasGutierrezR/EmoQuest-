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

// Bisquerra: la retroalimentacion post-mision cierra el ciclo de aprendizaje emocional
export default function FeedbackScreen() {
  const { misionId, opcionId } = useLocalSearchParams<{ misionId: string; opcionId: string }>();
  const router = useRouter();
  const completarMision = useGameStore((s) => s.completarMision);
  const insigniasObtenidas = useGameStore((s) => s.insigniasObtenidas);
  const misionesCompletadasAntes = useRef(useGameStore.getState().misionesCompletadas.slice());

  const mision = misiones.find((m) => m.id === misionId);
  const opcion = mision?.opciones.find((o) => o.id === opcionId);

  const escalaCard = useRef(new Animated.Value(0.88)).current;
  const opacidadCard = useRef(new Animated.Value(0)).current;
  const escalaXP = useRef(new Animated.Value(0.5)).current;
  const opacidadXP = useRef(new Animated.Value(0)).current;
  const escalaInsignia = useRef(new Animated.Value(0)).current;
  const opacidadInsignia = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!mision || !opcion) return;
    const yaCompletada = misionesCompletadasAntes.current.includes(misionId ?? '');
    if (!yaCompletada && misionId && opcionId) completarMision(misionId, opcionId);

    Animated.parallel([
      Animated.spring(escalaCard, { toValue: 1, damping: 14, stiffness: 100, useNativeDriver: true }),
      Animated.timing(opacidadCard, { toValue: 1, duration: 350, useNativeDriver: true }),
    ]).start();

    Animated.sequence([
      Animated.delay(280),
      Animated.parallel([
        Animated.spring(escalaXP, { toValue: 1, damping: 8, useNativeDriver: true }),
        Animated.timing(opacidadXP, { toValue: 1, duration: 280, useNativeDriver: true }),
      ]),
    ]).start();

    if (mision.insigniaDesbloqueada) {
      Animated.sequence([
        Animated.delay(580),
        Animated.parallel([
          Animated.spring(escalaInsignia, { toValue: 1, damping: 8, useNativeDriver: true }),
          Animated.timing(opacidadInsignia, { toValue: 1, duration: 280, useNativeDriver: true }),
        ]),
      ]).start();
    }
  }, []);

  if (!mision || !opcion) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.errorTexto}>No se encontro la informacion de la mision.</Text>
      </SafeAreaView>
    );
  }

  const colorAcento = ColorPorCompetencia[mision.competencia];
  const colorFondo = ColorLightPorCompetencia[mision.competencia];
  const insigniaDesbloqueada = mision.insigniaDesbloqueada
    ? insignias.find((i) => i.id === mision.insigniaDesbloqueada)
    : null;
  const insigniaObtenida = insigniaDesbloqueada && insigniasObtenidas.includes(insigniaDesbloqueada.id);

  const resultadoEmoji = opcion.esOptima ? '🌟' : opcion.xpOtorgado >= 25 ? '✅' : '💡';
  const resultadoLabel = opcion.esOptima ? '¡Respuesta óptima!' : opcion.xpOtorgado >= 25 ? 'Buena respuesta' : 'Sigue creciendo';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Icono de resultado */}
        <View style={styles.iconoContenedor}>
          <Text style={styles.icono}>{resultadoEmoji}</Text>
          <Text style={styles.resultadoLabel}>{resultadoLabel}</Text>
        </View>

        {/* Feedback card */}
        <Animated.View
          style={[
            styles.feedbackCard,
            { transform: [{ scale: escalaCard }], opacity: opacidadCard },
          ]}
        >
          <View style={[styles.feedbackHeader, { backgroundColor: colorAcento }]}>
            <Text style={styles.feedbackHeaderLabel}>TU RESPUESTA</Text>
          </View>
          <View style={styles.feedbackBody}>
            <Text style={styles.opcionElegida}>{opcion.texto}</Text>
            <View style={styles.separador} />
            <Text style={styles.feedbackLabel}>REFLEXION TEORICA</Text>
            <Text style={styles.feedbackTexto}>{opcion.feedback}</Text>
          </View>
        </Animated.View>

        {/* XP ganado */}
        <Animated.View
          style={[
            styles.xpCard,
            { backgroundColor: colorFondo, transform: [{ scale: escalaXP }], opacity: opacidadXP },
          ]}
        >
          <Text style={[styles.xpNumero, { color: colorAcento }]}>+{opcion.xpOtorgado} XP</Text>
          <Text style={styles.xpLabel}>{resultadoLabel}</Text>
        </Animated.View>

        {/* Insignia desbloqueada */}
        {insigniaDesbloqueada && insigniaObtenida && (
          <Animated.View
            style={[
              styles.insigniaCard,
              { borderColor: colorAcento, transform: [{ scale: escalaInsignia }], opacity: opacidadInsignia },
            ]}
          >
            <Text style={styles.insigniaEmoji}>{insigniaDesbloqueada.emoji}</Text>
            <Text style={styles.insigniaTitulo}>¡Insignia desbloqueada!</Text>
            <Text style={[styles.insigniaNombre, { color: colorAcento }]}>{insigniaDesbloqueada.nombre}</Text>
            <Text style={styles.insigniaDesc}>{insigniaDesbloqueada.descripcion}</Text>
          </Animated.View>
        )}

        {/* CTA */}
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: colorAcento }]}
          onPress={() => router.push('/misiones')}
          activeOpacity={0.88}
        >
          <Text style={styles.botonTexto}>Volver a misiones</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const cardShadow = {
  elevation: 4,
  shadowColor: Colors.primaryDark,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 12,
} as const;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20, paddingBottom: 40, alignItems: 'center' },
  errorTexto: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center', marginTop: 40 },

  iconoContenedor: { alignItems: 'center', marginBottom: 20 },
  icono: { fontSize: 64, textAlign: 'center' },
  resultadoLabel: { fontSize: 17, fontWeight: '800', color: Colors.textPrimary, marginTop: 8, letterSpacing: -0.3 },

  feedbackCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    width: '100%',
    marginBottom: 16,
    overflow: 'hidden',
    ...cardShadow,
  },
  feedbackHeader: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  feedbackHeaderLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 1,
  },
  feedbackBody: { padding: 20 },
  opcionElegida: { fontSize: 15, color: Colors.textPrimary, fontWeight: '700', lineHeight: 22, marginBottom: 16 },
  separador: { height: 1, backgroundColor: Colors.border, marginBottom: 16 },
  feedbackLabel: { fontSize: 11, fontWeight: '700', color: Colors.textTertiary, letterSpacing: 1, marginBottom: 8 },
  feedbackTexto: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },

  xpCard: {
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 40,
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  xpNumero: { fontSize: 48, fontWeight: '900', letterSpacing: -1 },
  xpLabel: { fontSize: 14, color: Colors.textSecondary, marginTop: 4, fontWeight: '600' },

  insigniaCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
    borderWidth: 2,
    ...cardShadow,
  },
  insigniaEmoji: { fontSize: 52, marginBottom: 10 },
  insigniaTitulo: { fontSize: 13, color: Colors.textTertiary, fontWeight: '600', marginBottom: 4 },
  insigniaNombre: { fontSize: 20, fontWeight: '800', marginBottom: 8, letterSpacing: -0.3 },
  insigniaDesc: { fontSize: 13, color: Colors.textSecondary, textAlign: 'center', lineHeight: 19 },

  boton: { borderRadius: 100, paddingVertical: 16, paddingHorizontal: 40, width: '100%', alignItems: 'center' },
  botonTexto: { color: Colors.textInverse, fontWeight: '800', fontSize: 16 },
});
