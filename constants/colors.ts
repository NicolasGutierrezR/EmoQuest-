/**
 * Paleta de colores de EmoQuest
 * Cada competencia SEL tiene su color representativo para consistencia visual
 */
export const Colors = {
  // Color primario — asociado a conciencia emocional (morado)
  primary: '#7C6FE0',
  primaryLight: '#EEEDFE',
  primaryDark: '#534AB7',

  // Regulación emocional — verde (calma, equilibrio)
  green: '#1bb87a',
  greenLight: '#edfaf3',

  // Autonomía emocional — ámbar (energía, determinación)
  amber: '#e6930a',
  amberLight: '#fff3d4',

  // Competencia social — naranja (conexión, dinamismo)
  orange: '#e85520',
  orangeLight: '#FAECE7',

  // Bienestar — rosa (calidez, plenitud)
  pink: '#d1456e',
  pinkLight: '#fbeaf0',

  // Fondos y superficies
  background: '#f8f8fc',
  surface: '#ffffff',

  // Tipografía
  textPrimary: '#1a1a2e',
  textSecondary: '#555577',
  textTertiary: '#9999aa',

  // Bordes
  border: '#e8e8f0',
} as const;

export type ColorKey = keyof typeof Colors;
