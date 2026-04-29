import React, { useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import type { Insignia } from '../types';

interface FeedbackModalProps {
  visible: boolean;
  feedbackTexto: string;
  xpGanado: number;
  insignia?: Insignia | null;
  onCerrar: () => void;
}

// Bisquerra: la retroalimentación debe ser formativa — explica el porqué, no evalúa
export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  visible,
  feedbackTexto,
  xpGanado,
  insignia,
  onCerrar,
}) => {
  const escala = useSharedValue(0.8);
  const opacidad = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      escala.value = withSpring(1, { damping: 12, stiffness: 100 });
      opacidad.value = withTiming(1, { duration: 300 });
    } else {
      escala.value = 0.8;
      opacidad.value = 0;
    }
  }, [visible]);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: escala.value }],
    opacity: opacidad.value,
  }));

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onCerrar}>
      <View style={styles.fondo}>
        <Animated.View style={[styles.tarjeta, estiloAnimado]}>
          <Text style={styles.titulo}>Reflexión</Text>
          <Text style={styles.feedback}>{feedbackTexto}</Text>

          <View style={styles.xpContenedor}>
            <Text style={styles.xpTexto}>+{xpGanado} XP</Text>
          </View>

          {insignia && (
            <View style={styles.insigniaContenedor}>
              <Text style={styles.insigniaEmoji}>{insignia.emoji}</Text>
              <Text style={styles.insigniaNombre}>¡Insignia desbloqueada!</Text>
              <Text style={styles.insigniaTitulo}>{insignia.nombre}</Text>
            </View>
          )}

          <TouchableOpacity style={styles.boton} onPress={onCerrar}>
            <Text style={styles.botonTexto}>Continuar</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  tarjeta: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  feedback: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 20,
  },
  xpContenedor: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginBottom: 16,
  },
  xpTexto: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 22,
  },
  insigniaContenedor: {
    alignItems: 'center',
    marginBottom: 16,
    padding: 16,
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    width: '100%',
  },
  insigniaEmoji: {
    fontSize: 40,
    marginBottom: 4,
  },
  insigniaNombre: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  insigniaTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  boton: {
    backgroundColor: Colors.primary,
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
