import React, { useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';

/**
 * Los 5 emojis representan el espectro emocional básico
 * Bisquerra: el vocabulario emocional visual facilita la identificación de emociones
 */
const EMOJIS = ['😊', '😄', '😐', '😞', '😤'];

interface EmojiSelectorProps {
  onSelect: (emoji: string) => void;
  seleccionado: string | null;
}

interface EmojiItemProps {
  emoji: string;
  seleccionado: boolean;
  onPress: () => void;
}

/**
 * Elemento individual del selector con animación de escala al seleccionar
 */
function EmojiItem({ emoji, seleccionado, onPress }: EmojiItemProps) {
  const escala = useSharedValue(1);

  useEffect(() => {
    // Animación de escala al seleccionar
    escala.value = withSpring(seleccionado ? 1.25 : 1, {
      damping: 12,
      stiffness: 150,
    });
  }, [seleccionado, escala]);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: escala.value }],
  }));

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Animated.View
        style={[
          styles.emojiContenedor,
          seleccionado && styles.emojiSeleccionado,
          estiloAnimado,
        ]}
      >
        <Text style={styles.emoji}>{emoji}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

/**
 * Selector de emoji para el diario emocional
 * Bisquerra: la expresión emocional mediante símbolos reduce la barrera del autoinforme
 */
export default function EmojiSelector({ onSelect, seleccionado }: EmojiSelectorProps) {
  return (
    <View style={styles.contenedor}>
      {EMOJIS.map((emoji) => (
        <EmojiItem
          key={emoji}
          emoji={emoji}
          seleccionado={seleccionado === emoji}
          onPress={() => onSelect(emoji)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
  },
  emojiContenedor: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  emojiSeleccionado: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  emoji: {
    fontSize: 28,
  },
});
