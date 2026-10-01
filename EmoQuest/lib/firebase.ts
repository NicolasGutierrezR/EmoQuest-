import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getAuth, type Auth } from 'firebase/auth';
// @ts-expect-error - getReactNativePersistence existe en tiempo de ejecución pero
// no siempre está en los tipos publicados de firebase/auth según la versión.
import { getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey) {
  throw new Error(
    'Faltan las variables de entorno de Firebase. Copia ".env.example" como ".env" ' +
      'en la carpeta EmoQuest y completa los valores desde la consola de Firebase.'
  );
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// En web, getAuth basta (usa su propia persistencia de navegador).
// En Android/iOS hay que decirle explícitamente que persista la sesión en AsyncStorage,
// o el usuario tendría que iniciar sesión cada vez que abre la app.
//
// El try/catch es necesario porque con Fast Refresh este módulo se puede volver a
// ejecutar; initializeAuth lanza error si ya se llamó antes, así que en ese caso
// simplemente recuperamos la instancia ya creada con getAuth.
let authInstance: Auth;
if (Platform.OS === 'web') {
  authInstance = getAuth(app);
} else {
  try {
    authInstance = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    authInstance = getAuth(app);
  }
}
export const auth: Auth = authInstance;

export const db = getFirestore(app);

export default app;
