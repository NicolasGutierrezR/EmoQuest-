# Requisitos Funcionales — EmoQuest

> Aplicación móvil gamificada de Aprendizaje Socioemocional (ASE) orientada a estudiantes universitarios.  
> Modelo teórico base: **Pentágono de Bisquerra** + **Teoría de Autodeterminación (TAD)**.  
> Plataforma: Android (React Native / Expo).

---

## RF-01 — Navegación principal

| ID | Requisito |
|----|-----------|
| RF-01.1 | La aplicación contará con cuatro pestañas de navegación inferior: **Inicio**, **Misiones**, **Diario** y **Perfil**. |
| RF-01.2 | La barra de pestañas tendrá forma de píldora flotante, mostrará un fondo de color en la pestaña activa y será transparente en las inactivas. |
| RF-01.3 | Desde cualquier pantalla de misión será posible navegar hacia la pantalla de detalle de misión (`/mision/[id]`). |
| RF-01.4 | Al completar una misión el sistema navegará automáticamente a la pantalla de retroalimentación (`/feedback`). |

---

## RF-02 — Pantalla de Inicio

| ID | Requisito |
|----|-----------|
| RF-02.1 | La pantalla mostrará un saludo contextual según la hora del día: "Buenos días", "Buenas tardes" o "Buenas noches", acompañado del nombre del usuario. |
| RF-02.2 | Se mostrará el avatar del usuario con su nivel actual y una barra de XP animada que refleje el progreso dentro del nivel. |
| RF-02.3 | Se mostrará la **misión del día**: la primera misión no completada correspondiente al nivel actual del usuario, con su color de competencia, título, descripción y XP máximo obtenible. |
| RF-02.4 | Si todas las misiones del nivel actual están completadas, se mostrará el mensaje "¡Todas completadas!" en lugar de la misión del día. |
| RF-02.5 | Se mostrará una tarjeta del **Diario Emocional** con el número de racha actual y un botón "Registrar →"; si el usuario ya registró hoy, el botón mostrará "✅ Listo". |
| RF-02.6 | Se mostrarán estadísticas de progreso: misiones completadas, XP total y nivel actual; al pulsarlas se navegará a la pantalla de Perfil. |

---

## RF-03 — Sistema de Misiones

| ID | Requisito |
|----|-----------|
| RF-03.1 | La pantalla de Misiones presentará las misiones agrupadas en **5 niveles** mediante una lista por secciones. |
| RF-03.2 | Cada nivel tendrá un encabezado de sección en forma de píldora con el nombre de la competencia SEL correspondiente. |
| RF-03.3 | Las misiones de niveles superiores al nivel actual del usuario estarán **bloqueadas**, mostrando un ícono de candado 🔒 y un mensaje indicando que debe completar el nivel anterior. |
| RF-03.4 | Las misiones desbloqueadas se mostrarán como tarjetas (`MisionCard`) tapeables que navegan al detalle de la misión. |
| RF-03.5 | Las misiones completadas mostrarán una superposición visual que indique su estado de completado. |
| RF-03.6 | La pantalla soportará **refresco manual** (pull-to-refresh) con un retardo de simulación de 600 ms. |
| RF-03.7 | Existirán exactamente **10 misiones**, distribuidas en 2 por nivel, una por cada competencia del pentágono de Bisquerra: Conciencia emocional, Regulación emocional, Autonomía emocional, Competencia social y Bienestar. |

---

## RF-04 — Detalle de Misión

| ID | Requisito |
|----|-----------|
| RF-04.1 | La pantalla de detalle mostrará el nombre de la competencia SEL con su color identificador y las estrellas de dificultad (escala de 1 a 5). |
| RF-04.2 | Se presentará una tarjeta de escenario con el contexto de la situación socioemocional planteada (indicador "📍 Situación"). |
| RF-04.3 | Se mostrarán **3 opciones de respuesta** en forma de tarjetas de selección; al pulsar una se resaltará con el color de la competencia. |
| RF-04.4 | El botón "Confirmar respuesta" permanecerá deshabilitado hasta que el usuario seleccione una opción. |
| RF-04.5 | Si la misión ya fue completada, las opciones estarán deshabilitadas y el botón mostrará "Misión completada". |
| RF-04.6 | Al confirmar la respuesta, el sistema navegará a la pantalla de Retroalimentación pasando `misionId` y `opcionId` como parámetros. |

---

## RF-05 — Pantalla de Retroalimentación

| ID | Requisito |
|----|-----------|
| RF-05.1 | Se mostrará un **ícono de resultado** según la calidad de la respuesta elegida: 🌟 óptima, ✅ buena, 💡 sigue creciendo. |
| RF-05.2 | Se mostrará el texto de la opción seleccionada junto con su **reflexión teórica** basada en el modelo de Bisquerra. |
| RF-05.3 | Se mostrará una tarjeta con los **XP ganados** (`+N XP`) en el color de la competencia de la misión. |
| RF-05.4 | Si la misión desbloquea una insignia y esta acaba de ser obtenida, se mostrará una tarjeta de **insignia desbloqueada** con animación de entrada. |
| RF-05.5 | Los elementos de la pantalla aparecerán mediante una **secuencia de animaciones** (spring + fade) con retardos escalonados. |
| RF-05.6 | La acción `completarMision` se ejecutará exactamente **una vez** por visita a la pantalla (con guardia de idempotencia). |
| RF-05.7 | Se mostrará un botón "Volver a misiones" para regresar a la pestaña de Misiones. |

---

## RF-06 — Diario Emocional

| ID | Requisito |
|----|-----------|
| RF-06.1 | La pantalla mostrará la fecha actual en formato largo (localización `es-CO`) y la racha activa con ícono 🔥. |
| RF-06.2 | Si el usuario ya realizó un registro emocional hoy, se mostrará el mensaje "✅ Ya registraste…" en lugar del formulario. |
| RF-06.3 | El formulario de registro incluirá un **selector de emoción base** con 5 opciones: 😊 😄 😐 😞 😤. |
| RF-06.4 | El formulario incluirá un campo de texto libre opcional para agregar una nota personal. |
| RF-06.5 | El formulario incluirá **etiquetas de estado emocional** seleccionables (chips toggle): `estrés`, `alegría`, `frustración`, `ansiedad`, `calma`, `motivación`. |
| RF-06.6 | El botón "Guardar +20 XP" llamará a `registrarDiario`, otorgará 20 XP y actualizará la racha. |
| RF-06.7 | Tras guardar se mostrará la confirmación "🌟 ¡Registro guardado! +20 XP". |
| RF-06.8 | Se mostrará un historial de los **últimos 7 registros** diarios ordenados de más reciente a más antiguo, con emoji, fecha, fragmento de nota y etiquetas. |

---

## RF-07 — Perfil de Usuario

| ID | Requisito |
|----|-----------|
| RF-07.1 | Se mostrará el avatar del usuario con su nombre y un botón "✏️ Editar nombre". |
| RF-07.2 | Al pulsar "Editar nombre" se abrirá un **modal** con un campo de texto (máximo 30 caracteres) y botones Cancelar / Guardar. |
| RF-07.3 | Se mostrarán las estadísticas consolidadas: misiones completadas, racha actual 🔥 y XP total. |
| RF-07.4 | Se mostrará la barra de progreso de XP (`XPBar`) correspondiente al nivel actual. |
| RF-07.5 | Se mostrará una cuadrícula de las **6 insignias**: las obtenidas con color y nombre, las bloqueadas con borde gris discontinuo y 🔒. |

---

## RF-08 — Sistema de XP y Niveles

| ID | Requisito |
|----|-----------|
| RF-08.1 | El XP total se acumulará a partir de misiones completadas y registros diarios. |
| RF-08.2 | El nivel del usuario se calculará como `min(floor(xpTotal / 200) + 1, 5)`, con un máximo de **nivel 5**. |
| RF-08.3 | Cada nivel comprende un rango de **200 XP**. |
| RF-08.4 | Las misiones otorgarán **10, 25 o 50 XP** según la opción elegida (baja, media u óptima respectivamente). |
| RF-08.5 | El registro diario otorgará siempre **20 XP fijos**. |
| RF-08.6 | El sistema expondrá el porcentaje de progreso dentro del nivel actual (valor entre 0 y 1) para ser usado por los componentes visuales. |

---

## RF-09 — Sistema de Racha

| ID | Requisito |
|----|-----------|
| RF-09.1 | La racha se incrementará en 1 cuando el usuario realice un registro diario en un día consecutivo al último registrado. |
| RF-09.2 | Si el usuario registra el mismo día que el último registro, la racha **no cambiará**. |
| RF-09.3 | Si el usuario no registra durante un día o más, la racha se **reiniciará a 1** en el próximo registro. |
| RF-09.4 | El sistema expondrá la propiedad `puedeRegistrarHoy` (booleano) para controlar la disponibilidad del formulario del diario. |

---

## RF-10 — Sistema de Insignias

| ID | Requisito |
|----|-----------|
| RF-10.1 | Existirán exactamente **6 insignias**, una por cada competencia SEL más una de carácter general. |
| RF-10.2 | Las insignias de competencia se desbloquearán al completar las **2 misiones** de la competencia correspondiente. |
| RF-10.3 | La insignia "Constante" (general) se desbloqueará al alcanzar una racha de **5 días consecutivos** en el diario. |
| RF-10.4 | El sistema verificará automáticamente las condiciones de desbloqueo tras cada misión completada y tras cada registro diario. |
| RF-10.5 | Cada insignia solo podrá desbloquearse **una vez** (operación idempotente). |
| RF-10.6 | La pantalla de Retroalimentación notificará visualmente el desbloqueo de una insignia únicamente si esta fue obtenida en esa sesión. |

---

## RF-11 — Avatar y Personalización

| ID | Requisito |
|----|-----------|
| RF-11.1 | El avatar se mostrará con un **anillo animado pulsante** (escala 1.0 ↔ 1.05 en bucle). |
| RF-11.2 | El color del borde del avatar cambiará según el nivel del usuario (violeta → verde → ámbar → naranja → rosa). |
| RF-11.3 | El avatar mostrará el número de nivel actual en una insignia en la esquina inferior derecha. |
| RF-11.4 | El usuario podrá **editar su nombre de usuario** desde la pantalla de Perfil. |

---

## RF-12 — Persistencia de Datos

| ID | Requisito |
|----|-----------|
| RF-12.1 | Todo el estado del juego (XP, nivel, racha, misiones completadas, insignias, registros diarios, nombre de usuario) se **persistirá localmente** mediante AsyncStorage. |
| RF-12.2 | Los datos se restaurarán automáticamente al abrir la aplicación. |
| RF-12.3 | El sistema dispondrá de una acción `reiniciarJuego()` que restablezca el estado al valor inicial. |
| RF-12.4 | La aplicación **no requerirá conexión a internet** ni backend externo para ninguna de sus funciones. |
