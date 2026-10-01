import { useGameStore } from '../store/useGameStore';
import { obtenerFechaLocal } from '../utils/fecha';

// Hook para gestionar la racha del diario emocional
// Bisquerra: la continuidad en el registro emocional fortalece la conciencia emocional
export const useStreak = () => {
  const rachaActual = useGameStore((s) => s.rachaActual);
  const ultimoRegistro = useGameStore((s) => s.ultimoRegistro);
  const actualizarRacha = useGameStore((s) => s.actualizarRacha);

  const hoy = obtenerFechaLocal();

  // Determinar si el usuario ya registró hoy
  const puedeRegistrarHoy = ultimoRegistro !== hoy;

  return {
    rachaActual,
    ultimoRegistro,
    puedeRegistrarHoy,
    actualizarRacha,
  };
};
