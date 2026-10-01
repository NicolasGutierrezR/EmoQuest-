import { collection, doc, getDocs, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { RegistroDiario } from '../types';

// Cada registro usa la fecha (YYYY-MM-DD) como ID del documento. Así Firestore
// garantiza, igual que las reglas de seguridad, que solo pueda existir un
// registro por día: escribir dos veces la misma fecha es un "update" sobre un
// documento existente, y eso está bloqueado por las reglas.
export const obtenerRegistrosDiario = async (uid: string): Promise<RegistroDiario[]> => {
  const ref = collection(db, 'users', uid, 'diario');
  const snap = await getDocs(ref);
  return snap.docs
    .map((d) => d.data() as RegistroDiario)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
};

export const guardarRegistroDiario = async (uid: string, registro: RegistroDiario): Promise<void> => {
  const ref = doc(db, 'users', uid, 'diario', registro.fecha);
  await setDoc(ref, { ...registro, creadoEn: serverTimestamp() });
};
