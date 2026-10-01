import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { EstadoJuego } from '../types';

// Todo lo de EstadoJuego excepto el diario, que vive en su propia subcolección
// (ver diarioService.ts) para que el documento del usuario no crezca sin límite.
export type ProgresoRemoto = Omit<EstadoJuego, 'registrosDiarios'>;

export const obtenerProgreso = async (uid: string): Promise<ProgresoRemoto | null> => {
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;

  const data = snap.data();
  return {
    nombreUsuario: data.nombreUsuario ?? 'Explorador',
    xpTotal: data.xpTotal ?? 0,
    nivel: data.nivel ?? 1,
    xpParaSiguienteNivel: data.xpParaSiguienteNivel ?? 100,
    rachaActual: data.rachaActual ?? 0,
    misionesCompletadas: data.misionesCompletadas ?? [],
    insigniasObtenidas: data.insigniasObtenidas ?? [],
    respuestasMisiones: data.respuestasMisiones ?? {},
    ultimoRegistro: data.ultimoRegistro ?? null,
  };
};

// Se usa una sola vez: la primera vez que una cuenta inicia sesión y todavía no
// tiene documento en Firestore (cuenta nueva, o progreso que solo existía local).
export const crearProgresoInicial = async (uid: string, progreso: ProgresoRemoto): Promise<void> => {
  const ref = doc(db, 'users', uid);
  await setDoc(ref, {
    ...progreso,
    creadoEn: serverTimestamp(),
    actualizadoEn: serverTimestamp(),
  });
};

// Actualiza solo los campos que cambiaron (merge), para no pisar accidentalmente
// el resto del documento remoto.
export const guardarProgreso = async (
  uid: string,
  cambios: Partial<ProgresoRemoto>
): Promise<void> => {
  const ref = doc(db, 'users', uid);
  await setDoc(ref, { ...cambios, actualizadoEn: serverTimestamp() }, { merge: true });
};
