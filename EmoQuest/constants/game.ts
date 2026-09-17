export const NIVEL_MAXIMO = 5 as const;
// Cada nivel tiene 2 misiones que otorgan máx. 50 XP c/u (opción óptima) = 100 XP,
// justo lo necesario para desbloquear el siguiente nivel al completarlas ambas.
export const XP_POR_NIVEL = 100 as const;
export const XP_DIARIO = 20 as const;

export type Nivel = 1 | 2 | 3 | 4 | 5;

export const NIVELES: Nivel[] = [1, 2, 3, 4, 5];

export type EmotionTag = 'estres' | 'alegria' | 'frustracion' | 'ansiedad' | 'calma' | 'motivacion';

export const EMOTION_TAGS: EmotionTag[] = [
  'estres',
  'alegria',
  'frustracion',
  'ansiedad',
  'calma',
  'motivacion',
];

export const EMOTION_EMOJIS: Record<string, string> = {
  estres: '😰',
  alegria: '😊',
  frustracion: '😤',
  ansiedad: '😟',
  calma: '😌',
  motivacion: '🔥',
};

export type CompetenciaEmoji = 'conciencia_emocional' | 'regulacion_emocional' | 'autonomia_emocional' | 'competencia_social' | 'bienestar';

export const COMPETENCIA_EMOJIS: Record<CompetenciaEmoji, string> = {
  conciencia_emocional: '🔍',
  regulacion_emocional: '🌊',
  autonomia_emocional: '⚓',
  competencia_social: '🌉',
  bienestar: '🏛️',
};

export const COMPETENCIAS_LIST: CompetenciaEmoji[] = [
  'conciencia_emocional',
  'regulacion_emocional',
  'autonomia_emocional',
  'competencia_social',
  'bienestar',
];
