import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';

interface EmojiSelectorProps {
  onSelect: (emoji: string) => void;
  seleccionado: string;
}

// Los 5 emojis representan el espectro emocional básico (Bisquerra: vocabulario emocional)
const EMOJIS = ['😊', '😄', '😐', '😞', '😤'];

export const EmojiSelector: React.FC<EmojiSelectorProps> = ({
  onSelect,
  seleccionado,
}) => {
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
  const escala = useSharedValue(1);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ scale: escala.value }],
  }));

  const handlePress = () => {
    // Animación de escala al seleccionar (Reanimated 2)
    escala.value = withSpring(1.25, { damping: 6, stiffness: 200 }, () => {
      escala.value = withSpring(1, { damping: 8 });
    });
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Animated.View
        style={[
          styles.emojiEnvoltorio,
          seleccionado && styles.emojiSeleccionado,
          estiloAnimado,
        ]}
      >
        <Text style={styles.emoji}>{emoji}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
  },
  emojiEnvoltorio: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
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
