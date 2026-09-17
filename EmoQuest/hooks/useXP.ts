import { useMemo } from 'react';
import { useGameStore } from '../store/useGameStore';
import { NIVEL_MAXIMO, XP_POR_NIVEL } from '../constants/game';

export const useXP = () => {
  const xpTotal = useGameStore((s) => s.xpTotal);
  const nivel = useGameStore((s) => s.nivel);
  const xpParaSiguienteNivel = useGameStore((s) => s.xpParaSiguienteNivel);

  return useMemo(() => {
    const esNivelMaximo = nivel >= NIVEL_MAXIMO;
    const xpNivelAnterior = (nivel - 1) * XP_POR_NIVEL;
    const xpEnNivelActual = esNivelMaximo ? XP_POR_NIVEL : xpTotal - xpNivelAnterior;
    const xpRangoNivel = XP_POR_NIVEL;
    const progresoNivel = esNivelMaximo ? 1 : Math.min(xpEnNivelActual / xpRangoNivel, 1);

    return {
      xpTotal,
      nivel,
      xpParaSiguienteNivel,
      xpEnNivelActual,
      xpRangoNivel,
      progresoNivel: Math.max(progresoNivel, 0),
      esNivelMaximo,
    };
  }, [xpTotal, nivel, xpParaSiguienteNivel]);
};
