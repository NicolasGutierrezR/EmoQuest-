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
        Animated.timing(pulso, { toValue: 1.05, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulso, { toValue: 1.0, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.anillo, { borderColor: colorBorde }, { transform: [{ scale: pulso }] }]}>
      <View style={[styles.interior, { backgroundColor: Colors.primaryMuted }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <View style={[styles.nivelBadge, { backgroundColor: colorBorde }]}>
        <Text style={styles.nivelTexto}>{nivel}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  anillo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  interior: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: { fontSize: 42 },
  nivelBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: Colors.surface,
  },
  nivelTexto: { color: Colors.surface, fontSize: 11, fontWeight: '800' },
});
