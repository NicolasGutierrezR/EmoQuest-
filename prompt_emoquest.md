# Prompt — Generación del proyecto EmoQuest
> React Native + Expo · Trabajo de Grado · Nicolás Gutiérrez Ramírez

---

Eres un desarrollador senior de React Native con Expo. Tu tarea es crear el proyecto base completo de una aplicación móvil llamada **EmoQuest**, orientada al fortalecimiento de la educación emocional en jóvenes universitarios mediante gamificación.

---

## CONTEXTO DEL PROYECTO

EmoQuest es una app móvil gamificada para Android (React Native + Expo) que trabaja competencias socioemocionales (SEL) basadas en el modelo pentagonal de Bisquerra. El usuario progresa a través de misiones emocionales situacionales, registra su estado en un diario diario, acumula XP, sube de nivel y gana insignias vinculadas a competencias SEL específicas.

---

## STACK TECNOLÓGICO

- React Native con Expo (managed workflow, TypeScript estricto)
- React Navigation v6 (bottom tabs + stack navigator)
- Zustand para estado global
- AsyncStorage para persistencia local
- React Native Reanimated 2 para animaciones
- NativeWind (Tailwind CSS para React Native) para estilos
- Expo Router para navegación basada en archivos

---

## ESTRUCTURA DE CARPETAS A GENERAR

```
EmoQuest/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx         # Bottom tab navigator con 4 tabs
│   │   ├── index.tsx           # Home: avatar, XP, misión del día, diario
│   │   ├── misiones.tsx        # Lista de misiones por nivel SEL
│   │   ├── diario.tsx          # Diario emocional con selector y racha
│   │   └── perfil.tsx          # Avatar, nivel, stats, insignias
│   ├── mision/
│   │   └── [id].tsx            # Pantalla dinámica de misión activa
│   ├── feedback.tsx            # Pantalla post-misión con XP y badge
│   └── _layout.tsx             # Root layout con providers
├── components/
│   ├── XPBar.tsx
│   ├── MisionCard.tsx
│   ├── EmojiSelector.tsx
│   ├── InsigniaChip.tsx
│   ├── AvatarCircle.tsx
│   └── FeedbackModal.tsx
├── store/
│   └── useGameStore.ts
├── data/
│   ├── misiones.ts
│   └── insignias.ts
├── hooks/
│   ├── useStreak.ts
│   └── useXP.ts
├── constants/
│   └── colors.ts
└── types/
    └── index.ts
```

---

## TIPOS BASE — `types/index.ts`

Define e implementa todos estos tipos con TypeScript estricto:

```typescript
type CompetenciaSEL =
  | 'conciencia_emocional'
  | 'regulacion_emocional'
  | 'autonomia_emocional'
  | 'competencia_social'
  | 'bienestar';

type NivelDificultad = 1 | 2 | 3 | 4 | 5;

interface Opcion {
  id: string;
  texto: string;
  esOptima: boolean;
  feedback: string; // Explicación reflexiva del porqué (basada en Bisquerra)
  xpOtorgado: number;
}

interface Mision {
  id: string;
  titulo: string;
  descripcion: string;
  escenario: string; // Situación cotidiana universitaria
  nivel: NivelDificultad;
  competencia: CompetenciaSEL;
  opciones: Opcion[];
  insigniaDesbloqueada?: string; // ID de insignia si aplica
}

interface Insignia {
  id: string;
  nombre: string;
  descripcion: string;
  competencia: CompetenciaSEL;
  emoji: string;
  condicion: string; // Descripción de cómo se desbloquea
  misionesRequeridas: number;
}

interface RegistroDiario {
  fecha: string; // ISO date string
  emojiSeleccionado: string;
  nota: string;
  etiquetas: string[];
  xpOtorgado: number;
}

interface EstadoJuego {
  nombreUsuario: string;
  xpTotal: number;
  nivel: number;
  xpParaSiguienteNivel: number;
  rachaActual: number;
  misionesCompletadas: string[]; // IDs
  insigniasObtenidas: string[];  // IDs
  registrosDiarios: RegistroDiario[];
  ultimoRegistro: string | null; // ISO date
}
```

---

## STORE ZUSTAND — `store/useGameStore.ts`

Implementa un store completo con estas acciones:

- `completarMision(misionId, opcionId)` → calcula XP, verifica insignias, actualiza nivel
- `registrarDiario(emoji, nota, etiquetas)` → agrega registro, actualiza racha, otorga XP
- `calcularNivel(xp)` → fórmula: `nivel = Math.floor(xp / 200) + 1`, máximo nivel 5
- `verificarInsignias()` → revisa condiciones de todas las insignias y desbloquea las cumplidas
- `actualizarRacha()` → verifica si el registro es del día siguiente al último, suma o reinicia
- Persistencia automática con AsyncStorage usando middleware `persist` de Zustand

---

## DATA — MISIONES `data/misiones.ts`

Crea un banco de al menos **10 misiones** situacionales distribuidas así:

| Nivel | Cantidad | Competencia SEL |
|-------|----------|-----------------|
| 1 | 2 misiones | `conciencia_emocional` |
| 2 | 2 misiones | `regulacion_emocional` |
| 3 | 2 misiones | `autonomia_emocional` |
| 4 | 2 misiones | `competencia_social` |
| 5 | 2 misiones | `bienestar` |

Cada misión tiene exactamente **3 opciones**:

- **Opción óptima** → 50 XP · feedback reflexivo basado en Bisquerra
- **Opción aceptable** → 25 XP · feedback que explica por qué es funcional pero no óptima
- **Opción poco adaptativa** → 10 XP · feedback que explica sin juzgar qué competencia falta

Los escenarios deben ser situaciones cotidianas universitarias realistas: parciales, relaciones con compañeros, presión académica, conflictos grupales, estrés por notas, etc.

---

## DATA — INSIGNIAS `data/insignias.ts`

Crea al menos **6 insignias**:

| ID | Nombre | Competencia | Condición |
|----|--------|-------------|-----------|
| `explorador_interior` | Explorador interior | `conciencia_emocional` | 2 misiones completadas |
| `regulador_sereno` | Regulador sereno | `regulacion_emocional` | 2 misiones completadas |
| `capitan_de_mi_mismo` | Capitán de mí mismo | `autonomia_emocional` | 2 misiones completadas |
| `puente_empatico` | Puente empático | `competencia_social` | 2 misiones completadas |
| `arquitecto_bienestar` | Arquitecto del bienestar | `bienestar` | 2 misiones completadas |
| `constante` | Constante | general | Racha de 5 días en el diario |

---

## COMPONENTES — ESPECIFICACIONES

### `XPBar.tsx`
- **Props:** `xpActual`, `xpMaximo`, `nivel`
- Barra animada con Reanimated 2 (animación de llenado suave al ganar XP)
- Muestra nivel actual y XP restante para el siguiente
- Color: degradado de `#7C6FE0` a `#534AB7`

### `MisionCard.tsx`
- **Props:** `mision`, `onPress`, `completada: boolean`
- Color de acento según competencia SEL:

| Competencia | Color |
|-------------|-------|
| `conciencia_emocional` | `#7C6FE0` morado |
| `regulacion_emocional` | `#1bb87a` verde |
| `autonomia_emocional` | `#e6930a` ámbar |
| `competencia_social` | `#e85520` naranja |
| `bienestar` | `#d1456e` rosa |

- Si `completada`, muestra overlay con ✓ y XP ganado

### `EmojiSelector.tsx`
- **Props:** `onSelect`, `seleccionado`
- 5 emojis: 😊 😄 😐 😞 😤
- Animación de escala al seleccionar (Reanimated 2)
- El seleccionado tiene borde `#7C6FE0` y fondo `#EEEDFE`

### `InsigniaChip.tsx`
- **Props:** `insignia`, `obtenida: boolean`
- Si obtenida: colores vivos según competencia
- Si no obtenida: gris con borde punteado y texto `???`
- Emoji visible siempre, nombre solo si obtenida

### `AvatarCircle.tsx`
- **Props:** `nivel`, `emoji: string`
- Borde de color según nivel:

| Nivel | Color |
|-------|-------|
| 1 | `#7C6FE0` |
| 2 | `#1bb87a` |
| 3 | `#e6930a` |
| 4 | `#e85520` |
| 5 | `#d1456e` |

- Animación de pulso suave con Reanimated 2

---

## PANTALLAS — ESPECIFICACIONES DETALLADAS

### `app/(tabs)/index.tsx` — Home
1. Saludo personalizado con nombre del usuario
2. `AvatarCircle` centrado con nivel
3. `XPBar` con progreso actual
4. Card de "Misión del día" (primera misión no completada del nivel actual)
5. Card de "Diario emocional" con racha actual y acceso rápido
6. Card de actividad secundaria disponible

### `app/(tabs)/misiones.tsx` — Misiones
- Header con nivel actual del usuario
- Lista de `MisionCard` agrupadas por nivel con `SectionList`
- Misiones de niveles superiores bloqueadas con candado
- Pull-to-refresh para recargar

### `app/mision/[id].tsx` — Misión activa
- Header con competencia SEL y nivel de dificultad
- Caja con el escenario de la misión
- 3 opciones como botones seleccionables
- Botón "Confirmar respuesta" que navega a `feedback.tsx`

### `app/feedback.tsx` — Feedback post-misión
- Animación de celebración al entrar (Reanimated 2)
- Texto de resultado con la opción elegida
- Caja de feedback reflexivo con explicación teórica
- XP ganado animado (contador que sube)
- Insignia obtenida si aplica (con animación de aparición)
- Botón para volver a misiones

### `app/(tabs)/diario.tsx` — Diario emocional
- Fecha actual prominente
- `EmojiSelector`
- Campo de texto para nota libre
- Chips de etiquetas: estrés, alegría, frustración, ansiedad, calma, motivación
- Racha actual con ícono de fuego 🔥
- Historial de últimos 7 días como mini-cards

### `app/(tabs)/perfil.tsx` — Perfil
- `AvatarCircle` grande centrado
- Stats en fila: misiones completadas, racha actual, XP total
- `XPBar` con progreso al siguiente nivel
- Sección de insignias en grid con `InsigniaChip`
- Botón para editar nombre de usuario

---

## PALETA DE COLORES — `constants/colors.ts`

```typescript
export const Colors = {
  primary:       '#7C6FE0',
  primaryLight:  '#EEEDFE',
  primaryDark:   '#534AB7',
  green:         '#1bb87a',
  greenLight:    '#edfaf3',
  amber:         '#e6930a',
  amberLight:    '#fff3d4',
  orange:        '#e85520',
  orangeLight:   '#FAECE7',
  pink:          '#d1456e',
  pinkLight:     '#fbeaf0',
  background:    '#f8f8fc',
  surface:       '#ffffff',
  textPrimary:   '#1a1a2e',
  textSecondary: '#555577',
  textTertiary:  '#9999aa',
  border:        '#e8e8f0',
}
```

---

## HOOKS

### `hooks/useStreak.ts`
- `actualizarRacha()` → verifica fecha del último registro
  - Último registro fue **ayer** → incrementa racha
  - Fue **hoy** → no cambia (ya registró)
  - Fue hace **más de un día** → reinicia racha a 0
- Retorna: `rachaActual`, `ultimoRegistro`, `puedeRegistrarHoy: boolean`

### `hooks/useXP.ts`
- `ganarXP(cantidad)` → con animación
- `xpParaSiguienteNivel(nivelActual)` → retorna `200 * nivelActual`
- `progresoNivel(xpTotal, nivel)` → retorna porcentaje `0–1` para la barra

---

## REQUISITOS GENERALES DE IMPLEMENTACIÓN

1. TypeScript estricto en todos los archivos — **cero `any`**
2. Todos los componentes con props tipadas con interfaces explícitas
3. Manejo de estados de carga en pantallas que leen de AsyncStorage
4. Navegación completamente tipada con los tipos de Expo Router
5. Todos los textos en español
6. Comentarios en el código explicando la lógica de gamificación y su fundamento teórico:
   ```typescript
   // Bisquerra: la retroalimentación debe ser formativa, no evaluativa
   // Octalysis CD2: el progreso visible sostiene la motivación intrínseca
   // SDT (Deci & Ryan): la autonomía en la elección refuerza la motivación
   ```
7. El proyecto debe ejecutarse con `npx expo start` sin errores
8. Estilos con NativeWind usando clases Tailwind; StyleSheet solo como fallback

---

## ORDEN DE GENERACIÓN DE ARCHIVOS

Genera los archivos en este orden exacto para evitar errores de importación:

1. `types/index.ts`
2. `constants/colors.ts`
3. `data/insignias.ts`
4. `data/misiones.ts`
5. `store/useGameStore.ts`
6. `hooks/useStreak.ts`
7. `hooks/useXP.ts`
8. `components/AvatarCircle.tsx`
9. `components/XPBar.tsx`
10. `components/MisionCard.tsx`
11. `components/EmojiSelector.tsx`
12. `components/InsigniaChip.tsx`
13. `components/FeedbackModal.tsx`
14. `app/_layout.tsx`
15. `app/(tabs)/_layout.tsx`
16. `app/(tabs)/index.tsx`
17. `app/(tabs)/misiones.tsx`
18. `app/(tabs)/diario.tsx`
19. `app/(tabs)/perfil.tsx`
20. `app/mision/[id].tsx`
21. `app/feedback.tsx`

---

## COMANDO FINAL

Al terminar de generar todos los archivos, muestra:

```bash
# Instalar dependencias
npx create-expo-app EmoQuest --template blank-typescript
cd EmoQuest
npx expo install react-native-reanimated
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
npx expo install react-native-screens react-native-safe-area-context
npm install zustand
npx expo install @react-native-async-storage/async-storage
npm install nativewind
npm install --save-dev tailwindcss

# Iniciar el proyecto
npx expo start
```
