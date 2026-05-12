// Gen Z palette — electric, vibrant, intentional
export const Colors = {
  // Primary — electric violet (more vibrant & energetic)
  primary:       '#6C47FF',
  primaryLight:  '#EDE8FF',
  primaryDark:   '#4E2FD4',
  primaryMuted:  '#F0ECFF',   // icon bubble backgrounds

  // Accent colors — rich, saturated, punchy
  green:         '#00C97A',
  greenLight:    '#DFFBEE',
  greenDark:     '#009A5C',

  amber:         '#FFB01F',
  amberLight:    '#FFF4D4',
  amberDark:     '#CC8C00',

  orange:        '#FF5733',
  orangeLight:   '#FFECE7',
  orangeDark:    '#CC4529',

  pink:          '#FF4081',
  pinkLight:     '#FFE4EE',
  pinkDark:      '#CC3368',

  // Surfaces — subtle lavender tint = premium branded feel
  background:    '#F6F3FF',
  surface:       '#FFFFFF',

  // Text — near-black with violet undertone connects to purple brand
  textPrimary:   '#0E0B22',
  textSecondary: '#48456A',
  textTertiary:  '#9490B8',
  textInverse:   '#FFFFFF',

  // UI
  border:        '#E4DFFA',
  borderStrong:  '#C0B8F0',

  // Special
  xpGold:        '#FFCA28',
} as const;

// Colores por competencia SEL (modelo pentagonal de Bisquerra)
export const ColorPorCompetencia: Record<string, string> = {
  conciencia_emocional: Colors.primary,
  regulacion_emocional: Colors.green,
  autonomia_emocional:  Colors.amber,
  competencia_social:   Colors.orange,
  bienestar:            Colors.pink,
  general:              Colors.primary,
};

export const ColorLightPorCompetencia: Record<string, string> = {
  conciencia_emocional: Colors.primaryLight,
  regulacion_emocional: Colors.greenLight,
  autonomia_emocional:  Colors.amberLight,
  competencia_social:   Colors.orangeLight,
  bienestar:            Colors.pinkLight,
  general:              Colors.primaryLight,
};

// Color del borde del avatar según nivel (Octalysis CD2: progreso visible)
export const ColorPorNivel: Record<number, string> = {
  1: Colors.primary,
  2: Colors.green,
  3: Colors.amber,
  4: Colors.orange,
  5: Colors.pink,
};
