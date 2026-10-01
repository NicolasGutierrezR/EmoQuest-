# EmoQuest

Aplicación móvil gamificada de Aprendizaje Socioemocional (ASE) para estudiantes universitarios, basada en el Pentágono de Bisquerra y la Teoría de Autodeterminación. Construida con React Native y Expo Router.

El detalle de los requisitos funcionales está en [REQUISITOS_FUNCIONALES.md](REQUISITOS_FUNCIONALES.md).

## Stack

- Expo / React Native (Expo Router para la navegación)
- Zustand + AsyncStorage para el estado local (caché de respaldo)
- Firebase (Authentication + Firestore) para cuentas de usuario y progreso en la nube

## Cómo correr el proyecto

```bash
cd EmoQuest
npm install
npm start
```

Esto abre el menú de Expo: desde ahí se puede correr en Android, iOS o en el navegador.

## Configurar Firebase (requerido)

La app no arranca sin esto, porque necesita conectarse a un proyecto de Firebase para el login y el guardado de progreso.

1. Crea un proyecto en [console.firebase.google.com](https://console.firebase.google.com).
2. Dentro del proyecto, activa:
   - **Authentication** (categoría "Seguridad") → pestaña "Sign-in method" → habilitar "Correo electrónico/contraseña".
   - **Firestore Database** (categoría "Bases de datos y almacenamiento") → "Crear base de datos" → modo de producción.
3. Registra una app Web (ícono `</>` desde la pantalla de inicio del proyecto, o en Configuración del proyecto → "Tus apps") y copia el objeto `firebaseConfig` que te entrega.
4. Dentro de `EmoQuest/`, copia `.env.example` como `.env` y completa los valores con los datos de ese `firebaseConfig`:

   ```bash
   cd EmoQuest
   cp .env.example .env
   ```

5. Publica las reglas de seguridad de Firestore: en la consola, dentro de "Firestore Database" → pestaña "Reglas", pega el contenido de [firestore.rules](firestore.rules) (en la raíz del repo) y publica.

El archivo `.env` nunca se sube al repositorio (está en `.gitignore`); cada persona que clone el proyecto necesita su propio `.env` apuntando a un proyecto de Firebase (propio o compartido por el equipo).

## Arquitectura de datos

El progreso se guarda primero en el dispositivo (Zustand + AsyncStorage), así que la app sigue funcionando sin conexión. Cuando hay sesión activa, cada cambio (completar una misión, registrar el diario, cambiar el nombre) también se escribe en Firestore:

```
users/{uid}                     → progreso general: XP, nivel, racha, misiones e insignias
users/{uid}/diario/{YYYY-MM-DD} → un registro del diario emocional por día
```

Al iniciar sesión, si la cuenta ya tiene progreso guardado en la nube, ese es el que se usa (soporta usar la cuenta desde más de un dispositivo). Si es la primera vez, se sube lo que haya localmente como punto de partida.

### Limitaciones conocidas

- Si una escritura a Firestore falla por falta de conexión, no se reintenta sola más tarde; la app avisa en la pantalla de Perfil pero el progreso solo queda respaldado localmente hasta la siguiente operación exitosa.
- El XP y las misiones completadas se calculan en el cliente. Las reglas de seguridad de Firestore impiden que esos valores retrocedan, pero no verifican la lógica completa del juego (eso requeriría Cloud Functions, fuera del alcance actual).
