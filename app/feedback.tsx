import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { INSIGNIAS } from '../data/insignias';
import { Colors } from '../constants/colors';

/**
 * Pantalla de feedback post-misión
 * Muestra la retroalimentación reflexiva y el XP ganado
 * Bisquerra: la retroalimentación formativa e inmediata refuerza el aprendizaje emocional
 */
export default function FeedbackScreen() {
  const router = useRouter();
  const { feedback, xpGanado, esOptima, insigniaId } = useLocalSearchParams<{
    misionId: string;
    opcionId: string;
    feedback: string;
    xpGanado: string;
    esOptima: string;
    insigniaId: string;
  }>();

  const esOptimaBool = esOptima === '1';
  const xp = parseInt(xpGanado ?? '0', 10);
  const insignia = insigniaId ? INSIGNIAS.find((i) => i.id === insigniaId) : undefined;

  // Animaciones
  const escalaIcono = useSharedValue(0);
  const escalaInsignia = useSharedValue(0);
  const opacidadContenido = useSharedValue(0);

  useEffect(() => {
    // Animación de entrada secuencial
    opacidadContenido.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.ease) });
    escalaIcono.value = withSequence(
      withSpring(1.2, { damping: 8, stiffness: 150 }),
      withSpring(1, { damping: 12, stiffness: 180 })
    );

    // La insignia aparece con un pequeño retraso si aplica
    if (insignia) {
      setTimeout(() => {
        escalaInsignia.value = withSequence(
          withSpring(1.15, { damping: 8, stiffness: 150 }),
          withSpring(1, { damping: 12, stiffness: 180 })
        );
      }, 500);
    }
  }, [escalaIcono, escalaInsignia, opacidadContenido, insignia]);

  const estiloIcono = useAnimatedStyle(() => ({
    transform: [{ scale: escalaIcono.value }],
  }));

  const estiloContenido = useAnimatedStyle(() => ({
    opacity: opacidadContenido.value,
  }));

  const estiloInsignia = useAnimatedStyle(() => ({
    transform: [{ scale: escalaInsignia.value }],
  }));

  const iconoResultado = esOptimaBool ? '🎉' : xp >= 25 ? '👍' : '💡';
  const tituloResultado = esOptimaBool
    ? '¡Respuesta óptima!'
    : xp >= 25
    ? '¡Buen enfoque!'
    : 'Hay un camino mejor';

  return (
    <SafeAreaView style={styles.segura}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={estiloContenido}>
          {/* Ícono de resultado con animación */}
          <View style={styles.centrado}>
            <Animated.Text style={[styles.iconoResultado, estiloIcono]}>
              {iconoResultado}
            </Animated.Text>
            <Text style={styles.tituloResultado}>{tituloResultado}</Text>
          </View>

          {/* XP ganado */}
          <View
            style={[
              styles.xpBadge,
              { backgroundColor: esOptimaBool ? Colors.green : Colors.amber },
            ]}
          >
            <Text style={styles.textoXP}>+{xp} XP ganados</Text>
          </View>

          {/* Feedback reflexivo */}
          <View style={styles.cajaFeedback}>
            <Text style={styles.tituloFeedback}>💬 Reflexión formativa</Text>
            <Text style={styles.textoFeedback}>{feedback}</Text>
          </View>

          {/* Insignia desbloqueada */}
          {insignia && (
            <Animated.View style={[styles.cajaInsignia, estiloInsignia]}>
              <Text style={styles.tituloInsignia}>🏆 ¡Insignia desbloqueada!</Text>
              <Text style={styles.emojiInsignia}>{insignia.emoji}</Text>
              <Text style={styles.nombreInsignia}>{insignia.nombre}</Text>
              <Text style={styles.descInsignia}>{insignia.descripcion}</Text>
            </Animated.View>
          )}

          {/* Botón volver */}
          <TouchableOpacity
            style={styles.boton}
            onPress={() => router.replace('/(tabs)/misiones')}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBoton}>Ver más misiones</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonSecundario}
            onPress={() => router.replace('/(tabs)')}
            activeOpacity={0.7}
          >
            <Text style={styles.textoBotonSecundario}>Ir al inicio</Text>
          </TouchableOpacity>
        </Animated.View>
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
    padding: 24,
    paddingBottom: 40,
  },
  centrado: {
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 20,
  },
  iconoResultado: {
    fontSize: 72,
    marginBottom: 12,
  },
  tituloResultado: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  xpBadge: {
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoXP: {
    color: Colors.surface,
    fontSize: 22,
    fontWeight: '800',
  },
  cajaFeedback: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  tituloFeedback: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  textoFeedback: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  cajaInsignia: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  tituloInsignia: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryDark,
    marginBottom: 10,
  },
  emojiInsignia: {
    fontSize: 52,
    marginBottom: 8,
  },
  nombreInsignia: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primaryDark,
    marginBottom: 6,
    textAlign: 'center',
  },
  descInsignia: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  boton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  textoBoton: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '700',
  },
  botonSecundario: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  textoBotonSecundario: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
});
