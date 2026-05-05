import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { ColorPorNivel, Colors } from '../constants/colors';

interface AvatarCircleProps {
  nivel: number;
  emoji: string;
}

// Octalysis CD2: el avatar visible refuerza la identidad del jugador y su progreso
export const AvatarCircle: React.FC<AvatarCircleProps> = ({ nivel, emoji }) => {
  const colorBorde = ColorPorNivel[nivel] ?? Colors.primary;
  const pulso = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulso, { toValue: 1.06, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulso, { toValue: 1.0, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const estiloAnimado = { transform: [{ scale: pulso }] };

  return (
    <Animated.View
      style={[styles.contenedor, { borderColor: colorBorde }, estiloAnimado]}
    >
      <View style={styles.circuloInterior}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <View style={[styles.nivelBadge, { backgroundColor: colorBorde }]}>
        <Text style={styles.nivelTexto}>{nivel}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  circuloInterior: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 40,
  },
  nivelBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  nivelTexto: {
    color: Colors.surface,
    fontSize: 11,
    fontWeight: '700',
  },
});
