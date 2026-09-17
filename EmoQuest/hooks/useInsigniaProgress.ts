import { useMemo } from 'react';
import { useGameStore } from '../store/useGameStore';
import { insignias } from '../data/insignias';
import { misiones } from '../data/misiones';

export interface InsigniaProgress {
  insigniaId: string;
  obtenida: boolean;
  progreso: number;
  requerido: number;
}

export const useInsigniaProgress = () => {
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const rachaActual = useGameStore((s) => s.rachaActual);
  const insigniasObtenidas = useGameStore((s) => s.insigniasObtenidas);

  return useMemo(() => {
    return insignias.map((insignia): InsigniaProgress => {
      const obtenida = insigniasObtenidas.includes(insignia.id);

      if (insignia.competencia === 'general') {
        return {
          insigniaId: insignia.id,
          obtenida,
          progreso: rachaActual,
          requerido: insignia.misionesRequeridas,
        };
      } else {
        const misionesDeCompetencia = misiones.filter(
          (m) => m.competencia === insignia.competencia
        );
        const completadas = misionesDeCompetencia.filter((m) =>
          misionesCompletadas.includes(m.id)
        ).length;

        return {
          insigniaId: insignia.id,
          obtenida,
          progreso: completadas,
          requerido: insignia.misionesRequeridas,
        };
      }
    });
  }, [misionesCompletadas, rachaActual, insigniasObtenidas]);
};
