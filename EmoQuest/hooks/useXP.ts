import { useMemo } from 'react';
import { useGameStore } from '../store/useGameStore';

const XP_POR_NIVEL = 200;

export const useXP = () => {
  const xpTotal = useGameStore((s) => s.xpTotal);
  const nivel = useGameStore((s) => s.nivel);
  const xpParaSiguienteNivel = useGameStore((s) => s.xpParaSiguienteNivel);

  return useMemo(() => {
    const xpNivelAnterior = (nivel - 1) * XP_POR_NIVEL;
    const xpEnNivelActual = xpTotal - xpNivelAnterior;
    const xpRangoNivel = XP_POR_NIVEL;
    const progresoNivel = Math.min(xpEnNivelActual / xpRangoNivel, 1);

    return {
      xpTotal,
      nivel,
      xpParaSiguienteNivel,
      xpEnNivelActual,
      xpRangoNivel,
      progresoNivel: Math.max(progresoNivel, 0),
    };
  }, [xpTotal, nivel, xpParaSiguienteNivel]);
};
