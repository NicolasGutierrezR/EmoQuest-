# EmoQuest

Este es el repositorio del Trabajo de Grado de Nicolás Gutiérrez Ramírez, titulado "Desarrollo de una aplicación móvil gamificada para el fortalecimiento de la educación emocional en adolescentes y jóvenes de la Universidad del Valle seccional Tuluá".

EmoQuest es una aplicación móvil gamificada de Aprendizaje Socioemocional (ASE) cuyo objetivo es contribuir al fortalecimiento de la educación emocional en jóvenes de los primeros semestres de la Universidad del Valle seccional Tuluá. Su diseño se basa en el Pentágono de competencias emocionales de Bisquerra, la Teoría de la Autodeterminación y el marco Octalysis. El usuario progresa a través de 10 misiones situacionales distribuidas en 5 niveles (una competencia por nivel), registra su estado de ánimo en un diario emocional, acumula experiencia (XP), mantiene una racha diaria y gana insignias. La aplicación está construida con React Native y Expo, usa Zustand con AsyncStorage para guardar el progreso en el dispositivo y Firebase (Authentication y Firestore) para las cuentas de usuario y el respaldo en la nube.

El detalle de los requisitos funcionales se encuentra en [REQUISITOS_FUNCIONALES.md](REQUISITOS_FUNCIONALES.md).

## Cómo probar la ejecución

Se recomienda ejecutar el proyecto de la carpeta "EmoQuest" con Node.js (se desarrolló con la versión 23.4.0 y npm 10.9.2) y probarlo en un dispositivo Android con la aplicación Expo Go, que es el entorno en el que fue evaluado. También puede ejecutarse en un emulador o en el navegador.

```bash
cd EmoQuest
npm install
npm start
```

Esto abre el menú de Expo, desde donde se puede escanear el código QR con Expo Go o abrir la aplicación en Android, iOS o la web. Antes de ejecutarlo es necesario configurar Firebase, como se describe a continuación.

### Configuración de Firebase (requerida)

La aplicación no arranca sin esta configuración, porque necesita conectarse a un proyecto de Firebase para el inicio de sesión y el guardado del progreso.

1. Crear un proyecto en [console.firebase.google.com](https://console.firebase.google.com).
2. Dentro del proyecto, activar:
   - **Authentication** → pestaña "Sign-in method" → habilitar "Correo electrónico/contraseña".
   - **Firestore Database** → "Crear base de datos" → modo de producción.
3. Registrar una aplicación Web (ícono `</>`) y copiar el objeto `firebaseConfig` que entrega.
4. Dentro de `EmoQuest/`, copiar `.env.example` como `.env` y completar los valores con los datos de ese `firebaseConfig`:

   ```bash
   cd EmoQuest
   cp .env.example .env
   ```

5. Publicar las reglas de seguridad: en la consola, dentro de "Firestore Database" → pestaña "Reglas", pegar el contenido de [firestore.rules](firestore.rules) (en la raíz del repositorio) y publicar.

El archivo `.env` nunca se sube al repositorio (está en `.gitignore`); cada persona que clone el proyecto necesita su propio `.env` apuntando a un proyecto de Firebase.

### Pruebas automatizadas

Las pruebas unitarias de la lógica del juego (XP, niveles, misiones, diario, racha, insignias, persistencia y sincronización) se ejecutan con Jest desde la carpeta "EmoQuest":

```bash
cd EmoQuest
npm test
```

Se definieron 38 casos de prueba, descritos en el Capítulo 7 del documento del trabajo de grado.

## Contenido del repositorio

EmoQuest:
Contiene el proyecto de Expo con el código fuente de la aplicación móvil.

- app: pantallas y rutas (Expo Router).
  - (auth): inicio de sesión, registro y recuperación de contraseña.
  - (tabs): las cuatro pestañas principales (Inicio, Misiones, Diario y Perfil).
  - mision/[id].tsx: detalle de una misión.
  - feedback.tsx: retroalimentación tras completar una misión.
- components: componentes reutilizables (AvatarCircle, EmojiSelector, FeedbackModal, InsigniaChip, MisionCard y XPBar).
- context: AuthContext, con la sesión y las funciones de autenticación.
- store: useGameStore, almacén global donde se concentran las reglas del juego.
- hooks: useXP, useStreak, useInsigniaProgress y useCompetenciaStats.
- services: progresoService y diarioService, para el acceso a Firestore.
- lib: inicialización de Firebase.
- data: contenido del juego (las 10 misiones y las 6 insignias).
- constants, types y utils: constantes del juego, tipos del dominio y manejo de fechas.
- __tests__: pruebas unitarias con Jest.

REQUISITOS_FUNCIONALES.md:
Contiene los requisitos funcionales de la aplicación, agrupados en doce módulos (RF-01 a RF-12).

firestore.rules:
Contiene las reglas de seguridad de Cloud Firestore.

prompt_emoquest.md:
Contiene el prompt utilizado para generar el proyecto base de la aplicación.

## Arquitectura de datos

El progreso se guarda primero en el dispositivo (Zustand con AsyncStorage), por lo que la aplicación sigue funcionando sin conexión. Cuando hay una sesión activa, cada cambio (completar una misión, registrar el diario o cambiar el nombre) también se escribe en Firestore con la siguiente estructura:

```
users/{uid}                     → progreso general: XP, nivel, racha, misiones e insignias
users/{uid}/diario/{YYYY-MM-DD} → un registro del diario emocional por día
```

Al iniciar sesión, si la cuenta ya tiene progreso guardado en la nube, ese es el que se usa, lo que permite utilizar la cuenta desde más de un dispositivo. Si es la primera vez, se sube lo que exista localmente como punto de partida.

### Limitaciones conocidas

- Si una escritura a Firestore falla por falta de conexión, no se reintenta de forma automática; la aplicación avisa en la pantalla de Perfil, pero el progreso solo queda respaldado en el dispositivo hasta la siguiente operación exitosa.
- El XP y las misiones completadas se calculan en el cliente. Las reglas de seguridad de Firestore impiden que esos valores retrocedan, pero no verifican la lógica completa del juego, lo cual requeriría Cloud Functions y queda fuera del alcance actual.
