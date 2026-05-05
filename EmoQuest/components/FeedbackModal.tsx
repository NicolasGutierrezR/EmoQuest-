import React, { useEffect, useRef } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, Animated } from 'react-native';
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
  const escala = useRef(new Animated.Value(0.8)).current;
  const opacidad = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(escala, { toValue: 1, damping: 12, stiffness: 100, useNativeDriver: true }),
        Animated.timing(opacidad, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    } else {
      escala.setValue(0.8);
      opacidad.setValue(0);
    }
  }, [visible]);

  const estiloAnimado = {
    transform: [{ scale: escala }],
    opacity: opacidad,
  };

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
