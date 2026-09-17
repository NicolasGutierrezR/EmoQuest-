// Modelo pentagonal de Bisquerra: cinco competencias socioemocionales (SEL)
export type CompetenciaSEL =
  | 'conciencia_emocional'
  | 'regulacion_emocional'
  | 'autonomia_emocional'
  | 'competencia_social'
  | 'bienestar';

export type NivelDificultad = 1 | 2 | 3 | 4 | 5;

export interface Opcion {
  id: string;
  texto: string;
  esOptima: boolean;
  // Bisquerra: la retroalimentación debe ser formativa, no evaluativa
  feedback: string;
  xpOtorgado: number;
}

export interface Mision {
  id: string;
  titulo: string;
  descripcion: string;
  // Situación cotidiana universitaria para contextualizar el aprendizaje emocional
  escenario: string;
  nivel: NivelDificultad;
  competencia: CompetenciaSEL;
  opciones: Opcion[];
  insigniaDesbloqueada?: string;
}

export interface Insignia {
  id: string;
  nombre: string;
  descripcion: string;
  competencia: CompetenciaSEL | 'general';
  emoji: string;
  condicion: string;
  misionesRequeridas: number;
}

export interface RegistroDiario {
  fecha: string; // ISO date string
  emojiSeleccionado: string;
  nota: string;
  etiquetas: string[];
  xpOtorgado: number;
}

export interface EstadoJuego {
  nombreUsuario: string;
  xpTotal: number;
  nivel: number;
  xpParaSiguienteNivel: number;
  rachaActual: number;
  misionesCompletadas: string[]; // IDs
  insigniasObtenidas: string[];  // IDs
  registrosDiarios: RegistroDiario[];
  ultimoRegistro: string | null; // ISO date
  respuestasMisiones: Record<string, string>; // misionId -> opcionId elegido
}
