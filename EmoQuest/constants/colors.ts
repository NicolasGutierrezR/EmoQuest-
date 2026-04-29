export const Colors = {
  primary:       '#7C6FE0',
  primaryLight:  '#EEEDFE',
  primaryDark:   '#534AB7',
  green:         '#1bb87a',
  greenLight:    '#edfaf3',
  amber:         '#e6930a',
  amberLight:    '#fff3d4',
  orange:        '#e85520',
  orangeLight:   '#FAECE7',
  pink:          '#d1456e',
  pinkLight:     '#fbeaf0',
  background:    '#f8f8fc',
  surface:       '#ffffff',
  textPrimary:   '#1a1a2e',
  textSecondary: '#555577',
  textTertiary:  '#9999aa',
  border:        '#e8e8f0',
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
