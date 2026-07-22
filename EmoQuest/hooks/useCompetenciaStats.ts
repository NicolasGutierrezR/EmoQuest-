import { useMemo } from 'react';
import { useGameStore } from '../store/useGameStore';
import { misiones } from '../data/misiones';
import type { CompetenciaSEL } from '../types';

export interface CompetenciaStats {
  competencia: CompetenciaSEL;
  completadas: number;
  total: number;
  porcentaje: number;
}

const COMPETENCIAS: CompetenciaSEL[] = [
  'conciencia_emocional',
  'regulacion_emocional',
  'autonomia_emocional',
  'competencia_social',
  'bienestar',
];

export const useCompetenciaStats = () => {
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);

  return useMemo(() => {
    return COMPETENCIAS.map((comp) => {
      const total = misiones.filter((m) => m.competencia === comp).length;
      const completadas = misiones.filter(
        (m) => m.competencia === comp && misionesCompletadas.includes(m.id)
      ).length;

      return {
        competencia: comp,
        completadas,
        total,
        porcentaje: total > 0 ? Math.round((completadas / total) * 100) : 0,
      };
    });
  }, [misionesCompletadas]);
};
