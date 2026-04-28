// Tipos base del sistema EmoQuest
// Basado en el modelo pentagonal de Bisquerra para competencias socioemocionales (SEL)

/**
 * Las cinco competencias socioemocionales según el modelo de Bisquerra (2003)
 * que forman la base del contenido educativo de EmoQuest
 */
export type CompetenciaSEL =
  | 'conciencia_emocional'
  | 'regulacion_emocional'
  | 'autonomia_emocional'
  | 'competencia_social'
  | 'bienestar';

/**
 * Niveles de dificultad de las misiones, del 1 (básico) al 5 (avanzado)
 * Correlacionan con la complejidad de la competencia SEL trabajada
 */
export type NivelDificultad = 1 | 2 | 3 | 4 | 5;

/**
 * Opción de respuesta dentro de una misión
 * Bisquerra: la retroalimentación debe ser formativa, no evaluativa
 */
export interface Opcion {
  id: string;
  texto: string;
  esOptima: boolean;
  /** Explicación reflexiva del porqué (basada en Bisquerra) */
  feedback: string;
  xpOtorgado: number;
}

/**
 * Misión emocional situacional con escenario universitario
 */
export interface Mision {
  id: string;
  titulo: string;
  descripcion: string;
  /** Situación cotidiana universitaria que contextualiza el dilema emocional */
  escenario: string;
  nivel: NivelDificultad;
  competencia: CompetenciaSEL;
  opciones: Opcion[];
  /** ID de insignia desbloqueada al completar esta misión, si aplica */
  insigniaDesbloqueada?: string;
}

/**
 * Insignia gamificada vinculada a una competencia SEL
 */
export interface Insignia {
  id: string;
  nombre: string;
  descripcion: string;
  competencia: CompetenciaSEL | 'general';
  emoji: string;
  /** Descripción de cómo se desbloquea */
  condicion: string;
  misionesRequeridas: number;
}

/**
 * Registro del diario emocional diario
 */
export interface RegistroDiario {
  /** ISO date string */
  fecha: string;
  emojiSeleccionado: string;
  nota: string;
  etiquetas: string[];
  xpOtorgado: number;
}

/**
 * Estado global del juego persistido en AsyncStorage
 */
export interface EstadoJuego {
  nombreUsuario: string;
  xpTotal: number;
  nivel: number;
  xpParaSiguienteNivel: number;
  rachaActual: number;
  /** IDs de misiones completadas */
  misionesCompletadas: string[];
  /** IDs de insignias obtenidas */
  insigniasObtenidas: string[];
  registrosDiarios: RegistroDiario[];
  /** ISO date del último registro, o null si no hay ninguno */
  ultimoRegistro: string | null;
}
