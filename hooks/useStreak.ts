import { useGameStore } from '../store/useGameStore';

/**
 * Hook para gestionar y consultar la racha del diario emocional
 * Bisquerra: la consistencia en el registro emocional es clave para el autoconocimiento
 */
export function useStreak() {
  const rachaActual = useGameStore((s) => s.rachaActual);
  const ultimoRegistro = useGameStore((s) => s.ultimoRegistro);
  const actualizarRacha = useGameStore((s) => s.actualizarRacha);

  /**
   * Determina si el usuario puede registrar en el diario hoy
   * Solo se permite un registro por día
   */
  const puedeRegistrarHoy: boolean = (() => {
    if (!ultimoRegistro) return true;
    const hoy = new Date().toDateString();
    const ultimo = new Date(ultimoRegistro).toDateString();
    return hoy !== ultimo;
  })();

  return {
    rachaActual,
    ultimoRegistro,
    puedeRegistrarHoy,
    actualizarRacha,
  };
}
