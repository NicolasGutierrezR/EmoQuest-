import React, { useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Insignia } from '../types';
import { Colors } from '../constants/colors';

interface FeedbackModalProps {
  visible: boolean;
  feedback: string;
  xpGanado: number;
  esOptima: boolean;
  insignia?: Insignia;
  onCerrar: () => void;
}

/**
 * Modal de retroalimentación post-respuesta
 * Bisquerra: la retroalimentación debe ser formativa, inmediata y centrada en el aprendizaje
 */
export default function FeedbackModal({
  visible,
  feedback,
  xpGanado,
  esOptima,
  insignia,
  onCerrar,
}: FeedbackModalProps) {
  const escalaContenido = useSharedValue(0.8);
  const opacidad = useSharedValue(0);
  const escalaInsignia = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      // Animación de entrada del contenido
      escalaContenido.value = withSpring(1, { damping: 14, stiffness: 150 });
      opacidad.value = withTiming(1, { duration: 250 });

      // Animación de la insignia si aplica (con retraso)
      if (insignia) {
        setTimeout(() => {
          escalaInsignia.value = withSequence(
            withSpring(1.2, { damping: 8, stiffness: 180 }),
            withSpring(1, { damping: 12, stiffness: 150 })
          );
        }, 400);
      }
    } else {
      escalaContenido.value = withTiming(0.8, { duration: 200, easing: Easing.in(Easing.ease) });
      opacidad.value = withTiming(0, { duration: 200 });
      escalaInsignia.value = 0;
    }
  }, [visible, insignia, escalaContenido, opacidad, escalaInsignia]);

  const estiloContenido = useAnimatedStyle(() => ({
    transform: [{ scale: escalaContenido.value }],
    opacity: opacidad.value,
  }));

  const estiloInsignia = useAnimatedStyle(() => ({
    transform: [{ scale: escalaInsignia.value }],
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onCerrar}
    >
      <View style={styles.fondo}>
        <Animated.View style={[styles.contenido, estiloContenido]}>
          {/* Ícono de resultado */}
          <Text style={styles.iconoResultado}>
            {esOptima ? '🎉' : xpGanado >= 25 ? '👍' : '💡'}
          </Text>

          {/* XP ganado */}
          <View style={[styles.xpBadge, { backgroundColor: esOptima ? Colors.green : Colors.amber }]}>
            <Text style={styles.textoXP}>+{xpGanado} XP</Text>
          </View>

          {/* Feedback reflexivo */}
          <View style={styles.cajaFeedback}>
            <Text style={styles.tituloFeedback}>Reflexión 💬</Text>
            <Text style={styles.textoFeedback}>{feedback}</Text>
          </View>

          {/* Insignia desbloqueada */}
          {insignia && (
            <Animated.View style={[styles.cajaInsignia, estiloInsignia]}>
              <Text style={styles.tituloInsignia}>🏆 ¡Insignia desbloqueada!</Text>
              <Text style={styles.emojiInsignia}>{insignia.emoji}</Text>
              <Text style={styles.nombreInsignia}>{insignia.nombre}</Text>
            </Animated.View>
          )}

          <TouchableOpacity style={styles.boton} onPress={onCerrar} activeOpacity={0.8}>
            <Text style={styles.textoBoton}>Continuar</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  contenido: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  iconoResultado: {
    fontSize: 48,
    marginBottom: 12,
  },
  xpBadge: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
  },
  textoXP: {
    color: Colors.surface,
    fontSize: 18,
    fontWeight: '800',
  },
  cajaFeedback: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    width: '100%',
  },
  tituloFeedback: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  textoFeedback: {
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  cajaInsignia: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  tituloInsignia: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primaryDark,
    marginBottom: 8,
  },
  emojiInsignia: {
    fontSize: 40,
    marginBottom: 4,
  },
  nombreInsignia: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  boton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
  },
  textoBoton: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '700',
  },
});
