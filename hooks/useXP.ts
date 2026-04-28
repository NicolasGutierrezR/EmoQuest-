import { useGameStore } from '../store/useGameStore';

/**
 * Hook para cálculos relacionados con el sistema de experiencia (XP)
 * Bisquerra: el sistema de recompensas debe reforzar la motivación intrínseca
 */
export function useXP() {
  const xpTotal = useGameStore((s) => s.xpTotal);
  const nivel = useGameStore((s) => s.nivel);
  const calcularNivel = useGameStore((s) => s.calcularNivel);

  /**
   * Calcula el XP necesario para alcanzar el siguiente nivel
   * Fórmula: 200 * nivelActual
   */
  function xpParaSiguienteNivel(nivelActual: number): number {
    return 200 * nivelActual;
  }

  /**
   * Calcula el progreso hacia el siguiente nivel como valor entre 0 y 1
   * Usado para la barra de progreso XP
   */
  function progresoNivel(xp: number, nivelActual: number): number {
    const xpMinNivel = (nivelActual - 1) * 200;
    const xpMaxNivel = nivelActual * 200;
    const progreso = (xp - xpMinNivel) / (xpMaxNivel - xpMinNivel);
    // Clamp entre 0 y 1 para evitar valores fuera de rango
    return Math.max(0, Math.min(1, progreso));
  }

  /**
   * XP restante para el siguiente nivel
   */
  const xpRestante = xpParaSiguienteNivel(nivel) - (xpTotal % (nivel * 200 || 200));

  return {
    xpTotal,
    nivel,
    calcularNivel,
    xpParaSiguienteNivel,
    progresoNivel,
    xpRestante: Math.max(0, xpRestante),
  };
}
