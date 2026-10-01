import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useGameStore } from '../store/useGameStore';

interface AuthContextValue {
  usuario: User | null;
  cargando: boolean;
  iniciarSesion: (correo: string, clave: string) => Promise<void>;
  registrarse: (correo: string, clave: string, nombre: string) => Promise<void>;
  cerrarSesion: () => Promise<void>;
  recuperarClave: (correo: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Traduce los códigos de error de Firebase Auth a mensajes entendibles en español.
// Firebase no trae esto incluido, y mostrar "auth/invalid-credential" al usuario no sirve de nada.
export const traducirErrorAuth = (error: unknown): string => {
  const codigo = (error as { code?: string })?.code ?? '';
  const mapa: Record<string, string> = {
    'auth/invalid-email': 'El correo no tiene un formato válido.',
    'auth/user-disabled': 'Esta cuenta fue deshabilitada.',
    'auth/user-not-found': 'No existe una cuenta con ese correo.',
    'auth/wrong-password': 'La contraseña es incorrecta.',
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/network-request-failed': 'Error de conexión. Revisa tu internet.',
    'auth/too-many-requests': 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
  };
  return mapa[codigo] ?? 'Ocurrió un error inesperado. Inténtalo de nuevo.';
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<User | null>(null);
  const [cargando, setCargando] = useState(true);

  // true mientras iniciarSesion()/registrarse() están sincronizando ellas mismas
  // el progreso con Firestore. Evita que el listener de abajo dispare una SEGUNDA
  // sincronización en paralelo para ese mismo login (ver vincularSesion en el store).
  const sincronizandoManualmente = useRef(false);

  useEffect(() => {
    // onAuthStateChanged es la única fuente de verdad sobre si hay sesión o no;
    // se dispara al arrancar la app (con el usuario guardado, si lo hay) y cada
    // vez que alguien inicia o cierra sesión.
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCargando(false);

      // Caso "sesión restaurada al abrir la app": nadie llamó a iniciarSesion()
      // ni a registrarse() en esta ejecución, así que nadie más va a traer el
      // progreso desde Firestore. Lo hacemos aquí.
      if (user && !sincronizandoManualmente.current) {
        useGameStore.getState().vincularSesion(user.uid);
      }
    });
    return unsubscribe;
  }, []);

  const iniciarSesion = async (correo: string, clave: string) => {
    sincronizandoManualmente.current = true;
    try {
      const credencial = await signInWithEmailAndPassword(auth, correo.trim(), clave);
      await useGameStore.getState().vincularSesion(credencial.user.uid);
    } finally {
      sincronizandoManualmente.current = false;
    }
  };

  const registrarse = async (correo: string, clave: string, nombre: string) => {
    sincronizandoManualmente.current = true;
    try {
      const nombreLimpio = nombre.trim();
      const credencial = await createUserWithEmailAndPassword(auth, correo.trim(), clave);
      // Guardamos el nombre en el perfil de Firebase Auth...
      await updateProfile(credencial.user, { displayName: nombreLimpio });
      // ...y también en el store local ANTES de sincronizar, para que el progreso
      // inicial que se sube a Firestore ya tenga el nombre correcto.
      useGameStore.getState().setNombreUsuario(nombreLimpio);
      await useGameStore.getState().vincularSesion(credencial.user.uid);
    } finally {
      sincronizandoManualmente.current = false;
    }
  };

  const cerrarSesion = async () => {
    await firebaseSignOut(auth);
    // Limpiamos el store local para que, si otra cuenta inicia sesión en este
    // mismo dispositivo, no vea por un instante el progreso de la cuenta anterior
    // antes de que vincularSesion traiga lo suyo.
    useGameStore.getState().reiniciarJuego();
  };

  const recuperarClave = async (correo: string) => {
    await sendPasswordResetEmail(auth, correo.trim());
  };

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, iniciarSesion, registrarse, cerrarSesion, recuperarClave }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
};
