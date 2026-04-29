import type { Insignia } from '../types';

// Insignias vinculadas a competencias SEL del modelo pentagonal de Bisquerra
export const insignias: Insignia[] = [
  {
    id: 'explorador_interior',
    nombre: 'Explorador interior',
    descripcion: 'Has comenzado a explorar y reconocer tus propias emociones.',
    competencia: 'conciencia_emocional',
    emoji: '🔍',
    condicion: 'Completa 2 misiones de conciencia emocional',
    misionesRequeridas: 2,
  },
  {
    id: 'regulador_sereno',
    nombre: 'Regulador sereno',
    descripcion: 'Has demostrado habilidad para manejar tus emociones con calma y eficacia.',
    competencia: 'regulacion_emocional',
    emoji: '🌊',
    condicion: 'Completa 2 misiones de regulación emocional',
    misionesRequeridas: 2,
  },
  {
    id: 'capitan_de_mi_mismo',
    nombre: 'Capitán de mí mismo',
    descripcion: 'Tomas decisiones alineadas con tus valores y responsabilidades personales.',
    competencia: 'autonomia_emocional',
    emoji: '⚓',
    condicion: 'Completa 2 misiones de autonomía emocional',
    misionesRequeridas: 2,
  },
  {
    id: 'puente_empatico',
    nombre: 'Puente empático',
    descripcion: 'Construyes relaciones significativas desde la empatía y la asertividad.',
    competencia: 'competencia_social',
    emoji: '🌉',
    condicion: 'Completa 2 misiones de competencia social',
    misionesRequeridas: 2,
  },
  {
    id: 'arquitecto_bienestar',
    nombre: 'Arquitecto del bienestar',
    descripcion: 'Cultivas activamente tu bienestar emocional y el de quienes te rodean.',
    competencia: 'bienestar',
    emoji: '🏛️',
    condicion: 'Completa 2 misiones de bienestar',
    misionesRequeridas: 2,
  },
  {
    id: 'constante',
    nombre: 'Constante',
    descripcion: 'Has mantenido un registro emocional diario durante 5 días consecutivos.',
    competencia: 'general',
    emoji: '🔥',
    condicion: 'Mantén una racha de 5 días en el diario emocional',
    misionesRequeridas: 5,
  },
];
