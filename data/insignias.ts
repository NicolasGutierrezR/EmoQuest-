import { Insignia } from '../types';

/**
 * Banco de insignias de EmoQuest
 * Cada insignia representa el logro de una competencia SEL del modelo Bisquerra
 * Las insignias refuerzan la motivación intrínseca mediante recompensas simbólicas
 */
export const INSIGNIAS: Insignia[] = [
  {
    id: 'explorador_interior',
    nombre: 'Explorador interior',
    descripcion:
      'Has comenzado a reconocer y nombrar tus emociones con precisión.',
    competencia: 'conciencia_emocional',
    emoji: '🔍',
    // Bisquerra: la conciencia emocional es la base de toda educación emocional
    condicion:
      'Completa 2 misiones de conciencia emocional para desbloquear esta insignia.',
    misionesRequeridas: 2,
  },
  {
    id: 'regulador_sereno',
    nombre: 'Regulador sereno',
    descripcion:
      'Dominas estrategias para gestionar tus emociones de forma adaptativa.',
    competencia: 'regulacion_emocional',
    emoji: '🌊',
    // Bisquerra: la regulación emocional implica manejar impulsos y tolerar la frustración
    condicion:
      'Completa 2 misiones de regulación emocional para desbloquear esta insignia.',
    misionesRequeridas: 2,
  },
  {
    id: 'capitan_de_mi_mismo',
    nombre: 'Capitán de mí mismo',
    descripcion: 'Actúas desde tus valores con responsabilidad y autoeficacia.',
    competencia: 'autonomia_emocional',
    emoji: '⚓',
    // Bisquerra: la autonomía emocional incluye autoestima, autoeficacia y resiliencia
    condicion:
      'Completa 2 misiones de autonomía emocional para desbloquear esta insignia.',
    misionesRequeridas: 2,
  },
  {
    id: 'puente_empatico',
    nombre: 'Puente empático',
    descripcion:
      'Construyes vínculos saludables desde la escucha activa y la empatía.',
    competencia: 'competencia_social',
    emoji: '🤝',
    // Bisquerra: la competencia social incluye comunicación, respeto y cooperación
    condicion:
      'Completa 2 misiones de competencia social para desbloquear esta insignia.',
    misionesRequeridas: 2,
  },
  {
    id: 'arquitecto_del_bienestar',
    nombre: 'Arquitecto del bienestar',
    descripcion:
      'Cultivas hábitos y experiencias que nutren tu florecimiento personal.',
    competencia: 'bienestar',
    emoji: '🏛️',
    // Bisquerra: el bienestar subjetivo es el objetivo último de la educación emocional
    condicion:
      'Completa 2 misiones de bienestar para desbloquear esta insignia.',
    misionesRequeridas: 2,
  },
  {
    id: 'constante',
    nombre: 'Constante',
    descripcion: 'Tu compromiso diario con el autoconocimiento es admirable.',
    competencia: 'general',
    emoji: '🔥',
    // La consistencia es clave para el desarrollo emocional sostenido
    condicion:
      'Registra tu diario emocional durante 5 días consecutivos para desbloquear esta insignia.',
    misionesRequeridas: 5,
  },
];
