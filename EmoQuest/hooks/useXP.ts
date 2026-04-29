import { useGameStore } from '../store/useGameStore';

// Hook para gestionar el XP y el progreso de nivel
// Octalysis CD2: el progreso visible sostiene la motivación intrínseca
export const useXP = () => {
  const xpTotal = useGameStore((s) => s.xpTotal);
  const nivel = useGameStore((s) => s.nivel);
  const xpParaSiguienteNivel = useGameStore((s) => s.xpParaSiguienteNivel);

  // XP requerido para el nivel anterior (inicio del rango del nivel actual)
  const xpNivelAnterior = (nivel - 1) * 200;

  // Calcula el XP para alcanzar el siguiente nivel desde el actual
  const xpParaSiguienteNivelCalc = (nivelActual: number): number => {
    return nivelActual * 200;
  };

  // Retorna el porcentaje de progreso dentro del nivel actual (0 a 1)
  // Octalysis CD2: la barra de progreso visualiza el avance hacia la meta
  const progresoNivel = (xpActual: number, nivelActual: number): number => {
    const inicio = (nivelActual - 1) * 200;
    const fin = nivelActual * 200;
    const rango = fin - inicio;
    const progreso = xpActual - inicio;
    return Math.min(Math.max(progreso / rango, 0), 1);
  };

  const xpEnNivelActual = xpTotal - xpNivelAnterior;
  const xpRangoNivel = xpParaSiguienteNivel - xpNivelAnterior;

  return {
    xpTotal,
    nivel,
    xpParaSiguienteNivel,
    xpEnNivelActual,
    xpRangoNivel,
    progresoNivel: progresoNivel(xpTotal, nivel),
    xpParaSiguienteNivelCalc,
  };
};
