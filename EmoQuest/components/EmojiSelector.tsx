import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Colors } from '../constants/colors';

interface EmojiSelectorProps {
  onSelect: (emoji: string) => void;
  seleccionado: string;
}

// Los 5 emojis representan el espectro emocional basico (Bisquerra: vocabulario emocional)
const EMOJIS = ['😊', '😄', '😐', '😞', '😤'];

export const EmojiSelector: React.FC<EmojiSelectorProps> = ({ onSelect, seleccionado }) => {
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
};

interface EmojiItemProps {
  emoji: string;
  seleccionado: boolean;
  onPress: () => void;
}

const EmojiItem: React.FC<EmojiItemProps> = ({ emoji, seleccionado, onPress }) => {
  const escala = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(escala, { toValue: 1.3, damping: 5, stiffness: 220, useNativeDriver: true }),
      Animated.spring(escala, { toValue: 1, damping: 8, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Animated.View
        style={[
          styles.emojiEnvoltorio,
          seleccionado && styles.emojiSeleccionado,
          { transform: [{ scale: escala }] },
        ]}
      >
        <Text style={styles.emoji}>{emoji}</Text>
        {seleccionado && <View style={styles.dot} />}
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  contenedor: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 8 },
  emojiEnvoltorio: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  emojiSeleccionado: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryMuted,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  emoji: { fontSize: 30 },
  dot: {
    position: 'absolute',
    bottom: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
});
