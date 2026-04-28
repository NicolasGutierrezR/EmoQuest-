import { Mision } from '../types';

/**
 * Banco de misiones situacionales de EmoQuest
 * Cada misión usa un escenario universitario realista para contextualizar
 * el dilema emocional, siguiendo el enfoque situacional de Bisquerra (2003)
 *
 * Distribución por competencia SEL:
 * - Niveles 1-2: conciencia_emocional (base de todo el modelo)
 * - Niveles 3-4: regulacion_emocional (gestión adaptativa)
 * - Niveles 5-6: autonomia_emocional (autorregulación interna)
 * - Niveles 7-8: competencia_social (habilidades interpersonales)
 * - Niveles 9-10: bienestar (florecimiento personal)
 */
export const MISIONES: Mision[] = [
  // ─── NIVEL 1: CONCIENCIA EMOCIONAL ───────────────────────────────────────
  {
    id: 'ce_01',
    titulo: 'El parcial que me paralizó',
    descripcion:
      'Identifica qué emoción experimentas antes de un examen difícil.',
    escenario:
      'Son las 7:00 am del día de tu parcial de Cálculo. Mientras desayunas, sientes que el estómago se te aprieta, te cuesta concentrarte en las notas y pensar en la hora del examen te genera una sensación intensa. ¿Cómo describirías lo que sientes?',
    nivel: 1,
    competencia: 'conciencia_emocional',
    opciones: [
      {
        id: 'ce_01_a',
        texto:
          'Reconozco que siento ansiedad: identifica el pensamiento catastrófico detrás y lo escribo en mi cuaderno.',
        esOptima: true,
        // Bisquerra: nombrar la emoción con precisión es el primer paso de la conciencia emocional
        feedback:
          'Excelente. Nombrar la emoción ("ansiedad") y relacionarla con un pensamiento específico activa la corteza prefrontal y reduce la intensidad emocional. Bisquerra señala que el vocabulario emocional preciso es una herramienta de regulación en sí mismo.',
        xpOtorgado: 50,
      },
      {
        id: 'ce_01_b',
        texto: 'Siento que "estoy nervioso", pero no pienso más en eso.',
        esOptima: false,
        // Reconocer la emoción parcialmente es un paso, pero sin profundidad no genera aprendizaje
        feedback:
          'Reconocer el nerviosismo es un buen inicio. Sin embargo, detenerse en la etiqueta genérica sin explorar su causa limita la conciencia emocional. Bisquerra propone identificar también la intensidad y el detonante para una comprensión más completa.',
        xpOtorgado: 25,
      },
      {
        id: 'ce_01_c',
        texto:
          'No pienso en cómo me siento, solo me enfoco en repasar los temas.',
        esOptima: false,
        // Evitar la emoción puede funcionar a corto plazo, pero impide el desarrollo de la conciencia emocional
        feedback:
          'Ignorar la emoción no la elimina; puede aumentar su intensidad. Bisquerra destaca que evitar el reconocimiento emocional es una estrategia de evitación que, a largo plazo, reduce la competencia para gestionar situaciones de estrés académico.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: undefined,
  },
  {
    id: 'ce_02',
    titulo: '¿Por qué me molestó tanto?',
    descripcion:
      'Explora la emoción detrás de un conflicto con un compañero de grupo.',
    escenario:
      'En tu equipo de proyecto, Carlos no entregó su parte a tiempo por segunda vez. Cuando lo mencionas en el grupo de WhatsApp, él responde con una excusa vaga y el resto del equipo guarda silencio. Sientes una reacción intensa que te dificulta responder con calma.',
    nivel: 1,
    competencia: 'conciencia_emocional',
    opciones: [
      {
        id: 'ce_02_a',
        texto:
          'Hago una pausa y me pregunto: ¿qué emoción específica siento? Identifico frustración e injusticia, y reconozco que lo que me molesta es la falta de responsabilidad.',
        esOptima: true,
        // Bisquerra: diferenciar entre emociones primarias (frustración) y secundarias (injusticia percibida)
        feedback:
          'Perfecto. Distinguir la emoción primaria (frustración) de la valoración cognitiva (injusticia) muestra madurez emocional. Según Bisquerra, esta capacidad de análisis permite respuestas más adaptativas y menos reactivas en conflictos interpersonales.',
        xpOtorgado: 50,
      },
      {
        id: 'ce_02_b',
        texto: 'Sé que estoy enojado, pero espero a calmarme antes de escribir.',
        esOptima: false,
        feedback:
          'Esperar es una estrategia válida de regulación, pero sin identificar la emoción con precisión pierdes información valiosa sobre lo que realmente te afecta. Bisquerra propone que la conciencia emocional precede y enriquece cualquier estrategia de regulación.',
        xpOtorgado: 25,
      },
      {
        id: 'ce_02_c',
        texto:
          'Escribo inmediatamente en el grupo que Carlos siempre hace lo mismo.',
        esOptima: false,
        // Actuar desde la emoción sin reconocerla ni gestionarla escala el conflicto
        feedback:
          'Actuar desde la emoción sin reconocerla primero suele escalar el conflicto. Bisquerra advierte que la reactividad emocional no gestionada daña las relaciones grupales y reduce la efectividad del trabajo colaborativo.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: 'explorador_interior',
  },

  // ─── NIVEL 2: REGULACIÓN EMOCIONAL ───────────────────────────────────────
  {
    id: 're_01',
    titulo: 'La nota que me hundió',
    descripcion: 'Gestiona la frustración después de obtener una nota baja.',
    escenario:
      'Acabas de ver en el sistema que reprobaste el primer parcial de Estadística con 2.8. Habías estudiado más que en otros semestres y esperabas al menos un 4.0. La decepción es intensa y sientes ganas de tirar la toalla con esa materia.',
    nivel: 2,
    competencia: 'regulacion_emocional',
    opciones: [
      {
        id: 're_01_a',
        texto:
          'Permito que la decepción esté presente unos minutos, luego analizo qué salió mal y busco al profesor para entender los errores.',
        esOptima: true,
        // Bisquerra: la regulación no es suprimir sino canalizar la emoción hacia acciones constructivas
        feedback:
          'Excelente estrategia. Permitir la emoción sin suprimirla y luego orientarla hacia acción concreta (buscar retroalimentación) es lo que Bisquerra llama "regulación adaptativa". La emoción se convierte en información útil para el aprendizaje.',
        xpOtorgado: 50,
      },
      {
        id: 're_01_b',
        texto:
          'Me distraigo con redes sociales hasta que el malestar baje un poco.',
        esOptima: false,
        // La distracción puede ser válida como regulación transitoria, pero no genera aprendizaje
        feedback:
          'La distracción temporal puede reducir la intensidad emocional a corto plazo. Sin embargo, Bisquerra diferencia entre estrategias de regulación de fuga (evitación) y de afrontamiento activo. La primera tiene efectos limitados y no produce crecimiento emocional.',
        xpOtorgado: 25,
      },
      {
        id: 're_01_c',
        texto:
          'Concluyo que Estadística no es para mí y considero retirarme de la materia.',
        esOptima: false,
        // La generalización desde una emoción negativa intensa es una distorsión cognitiva (pensamiento todo-o-nada)
        feedback:
          'Tomar decisiones importantes desde el pico de una emoción negativa intensa raramente es adaptativo. Bisquerra advierte sobre el pensamiento catastrófico como sesgo cognitivo que amplifica la emoción y restringe las opciones percibidas.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: undefined,
  },
  {
    id: 're_02',
    titulo: 'Presentación en público',
    descripcion: 'Regula el miedo escénico antes de una exposición grupal.',
    escenario:
      'En 10 minutos debes presentar tu proyecto final ante 30 compañeros y dos profesores. Sientes taquicardia, las manos te sudan y tu mente empieza a generar pensamientos del tipo: "voy a hacer el ridículo", "me voy a quedar en blanco".',
    nivel: 2,
    competencia: 'regulacion_emocional',
    opciones: [
      {
        id: 're_02_a',
        texto:
          'Hago 3 respiraciones diafragmáticas lentas, reformulo el pensamiento ("puedo manejar esto, me preparé") y visualizo los primeros 30 segundos de la presentación.',
        esOptima: true,
        // Bisquerra: técnicas de regulación cognitivo-conductuales para el manejo de la ansiedad situacional
        feedback:
          'Combinación efectiva de regulación fisiológica (respiración), cognitiva (reformulación) y conductual (visualización). Bisquerra describe este tipo de repertorio multimodal como indicador de alta competencia en regulación emocional.',
        xpOtorgado: 50,
      },
      {
        id: 're_02_b',
        texto: 'Me repito mentalmente que no es para tanto y entro a presentar.',
        esOptima: false,
        feedback:
          'La autosugestión positiva puede ayudar moderadamente. Sin embargo, sin técnicas de regulación fisiológica (como la respiración) los síntomas somáticos persisten y pueden dificultar la presentación. Bisquerra recomienda abordar tanto el componente cognitivo como el fisiológico.',
        xpOtorgado: 25,
      },
      {
        id: 're_02_c',
        texto:
          'Le pido a mi compañero que empiece él para ganar tiempo y espero que el nerviosismo desaparezca solo.',
        esOptima: false,
        // Evitar la situación refuerza el miedo escénico a largo plazo (condicionamiento evitativo)
        feedback:
          'Evitar la situación ansiógena refuerza el miedo a largo plazo (condicionamiento evitativo). Bisquerra señala que la exposición gradual con recursos de regulación es más efectiva que la evitación para reducir la ansiedad situacional.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: 'regulador_sereno',
  },

  // ─── NIVEL 3: AUTONOMÍA EMOCIONAL ────────────────────────────────────────
  {
    id: 'ae_01',
    titulo: 'La presión del grupo',
    descripcion: 'Mantén tus valores cuando el grupo te presiona a hacer trampa.',
    escenario:
      'Tu grupo de amigos te propone copiar las respuestas del taller de Ética Empresarial que entregan mañana. Dicen que "todos lo hacen" y que si no participas eres "muy intenso". Sientes presión social pero también malestar interno.',
    nivel: 3,
    competencia: 'autonomia_emocional',
    opciones: [
      {
        id: 'ae_01_a',
        texto:
          'Reconozco el malestar como una señal de mis valores, les explico amablemente que prefiero no hacerlo por mis principios y les ofrezco ayudarles a preparar el taller honestamente.',
        esOptima: true,
        // Bisquerra: la autonomía emocional incluye la capacidad de actuar conforme a los propios valores
        feedback:
          'Esta respuesta muestra autonomía emocional plena: escuchas tu malestar como guía ética, comunicas tus valores sin agresividad y propones una alternativa constructiva. Bisquerra define la autonomía emocional como la capacidad de actuar desde la propia brújula interna, independientemente de la presión externa.',
        xpOtorgado: 50,
      },
      {
        id: 'ae_01_b',
        texto:
          'Dices que no puedes porque tienes otras cosas que hacer, evitando el conflicto.',
        esOptima: false,
        feedback:
          'Evitar el conflicto protege la relación a corto plazo, pero no comunica tus valores ni desarrolla autonomía emocional real. Bisquerra distingue entre la conformidad pasiva (evitación) y la autonomía activa (acción desde valores propios), señalando que solo la segunda fortalece la identidad emocional.',
        xpOtorgado: 25,
      },
      {
        id: 'ae_01_c',
        texto: 'Participas de la copia para no quedar mal con el grupo.',
        esOptima: false,
        // Ceder a la presión social sin evaluar las consecuencias refleja baja autonomía emocional
        feedback:
          'Ceder a la presión social ignorando el malestar interno es una señal de baja autonomía emocional. Bisquerra señala que actuar en contra de los propios valores genera disonancia cognitiva y emocional que afecta la autoestima y el bienestar a largo plazo.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: undefined,
  },
  {
    id: 'ae_02',
    titulo: 'El fracaso como maestro',
    descripcion: 'Desarrolla resiliencia después de reprobar una materia.',
    escenario:
      'Reprobaste Cálculo II y deberás cursarla nuevamente el próximo semestre. Varios conocidos lo saben y algunos hacen comentarios sobre tu rendimiento. Sientes vergüenza y dudas sobre tu capacidad académica.',
    nivel: 3,
    competencia: 'autonomia_emocional',
    opciones: [
      {
        id: 'ae_02_a',
        texto:
          'Reconozco que reprobar duele, pero no define mi valía. Analizo qué estrategias de estudio no funcionaron y diseño un plan diferente para la próxima vez, independientemente de lo que opinen los demás.',
        esOptima: true,
        // Bisquerra: la autonomía emocional incluye autoestima realista y resiliencia ante el fracaso
        feedback:
          'Respuesta que refleja autoestima estable y resiliencia. Bisquerra describe la resiliencia como la capacidad de recuperarse de las adversidades manteniendo la integridad emocional. Separar el resultado (nota) de la valía personal es una competencia central de la autonomía emocional.',
        xpOtorgado: 50,
      },
      {
        id: 'ae_02_b',
        texto:
          'Decides no hablar del tema con nadie y sigues adelante sin reflexionar sobre qué pasó.',
        esOptima: false,
        feedback:
          'El silencio puede proteger de la vergüenza inmediata, pero sin reflexión no hay aprendizaje ni crecimiento. Bisquerra señala que la resiliencia no es solo "aguantar" sino aprender del proceso, lo que requiere cierto nivel de autoanálisis.',
        xpOtorgado: 25,
      },
      {
        id: 'ae_02_c',
        texto:
          'Concluyes que no eres bueno para las matemáticas y decides cambiar de carrera.',
        esOptima: false,
        // Generalización catastrófica desde un fracaso puntual sin autoeficacia
        feedback:
          'Generalizar un fracaso puntual a toda una capacidad es un sesgo cognitivo llamado "generalización excesiva". Bisquerra advierte que la baja autoeficacia percibida (creer que no se puede) es el mayor obstáculo para la autonomía emocional y el crecimiento personal.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: 'capitan_de_mi_mismo',
  },

  // ─── NIVEL 4: COMPETENCIA SOCIAL ─────────────────────────────────────────
  {
    id: 'cs_01',
    titulo: 'El conflicto del trabajo en equipo',
    descripcion: 'Resuelve un conflicto de forma asertiva en tu grupo de proyecto.',
    escenario:
      'En tu equipo de tesis, Ana y Diego llevan dos semanas sin hablarse después de una discusión sobre el enfoque metodológico. El ambiente es tenso, la productividad bajó y el asesor ya notó el problema. Como líder informal del grupo, el resto te pide que hagas algo.',
    nivel: 4,
    competencia: 'competencia_social',
    opciones: [
      {
        id: 'cs_01_a',
        texto:
          'Propongo una reunión privada primero con cada uno para escuchar su perspectiva sin juicios, luego los junto para que expresen sus necesidades con respeto y busquen un acuerdo enfocado en el proyecto.',
        esOptima: true,
        // Bisquerra: la mediación empática es una habilidad central de la competencia social
        feedback:
          'Respuesta ejemplar de competencia social. La escucha activa individual antes de la mediación grupal reduce la defensividad. Bisquerra describe la resolución de conflictos constructiva como una de las habilidades más complejas de la competencia social, que requiere empatía, asertividad y orientación al consenso.',
        xpOtorgado: 50,
      },
      {
        id: 'cs_01_b',
        texto:
          'Les envías un mensaje al grupo recordando que hay que ser profesionales y que el conflicto personal no debe afectar el trabajo.',
        esOptima: false,
        feedback:
          'Apelar a la profesionalidad puede funcionar parcialmente, pero no aborda las emociones subyacentes ni facilita la reconciliación real. Bisquerra señala que los conflictos interpersonales requieren atención emocional, no solo racional, para resolverse de forma duradera.',
        xpOtorgado: 25,
      },
      {
        id: 'cs_01_c',
        texto:
          'Decides no meterte porque "los problemas entre ellos los deben resolver ellos".',
        esOptima: false,
        // La inacción ante conflictos grupales perpetúa el daño y reduce la cohesión del equipo
        feedback:
          'La no intervención en conflictos grupales que afectan el trabajo colectivo no es neutralidad sino evasión. Bisquerra indica que la competencia social implica saber cuándo y cómo intervenir para preservar el bienestar del grupo y el logro de objetivos compartidos.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: undefined,
  },
  {
    id: 'cs_02',
    titulo: 'El compañero que lo está pasando mal',
    descripcion: 'Practica la empatía activa con un compañero en dificultad.',
    escenario:
      'Tu compañero Tomás, que antes era muy activo en clase, lleva semanas sin participar, parece cansado y en el último trabajo grupal entregó algo muy por debajo de su nivel habitual. Hoy en el descanso lo ves solo, mirando el celular sin hacer nada.',
    nivel: 4,
    competencia: 'competencia_social',
    opciones: [
      {
        id: 'cs_02_a',
        texto:
          'Me acerco, le pregunto cómo está con genuino interés, escucho sin interrumpir ni dar consejos no pedidos, y le hago saber que puede contar conmigo si necesita algo.',
        esOptima: true,
        // Bisquerra: la empatía activa implica presencia, escucha sin juicio y respuesta sin consejo impuesto
        feedback:
          'Respuesta que encarna la empatía activa. Bisquerra distingue entre la empatía cognitiva (entender la situación del otro) y la empatía afectiva (sentir con el otro). Tu acercamiento combina ambas y respeta la autonomía de Tomás al no imponerle soluciones.',
        xpOtorgado: 50,
      },
      {
        id: 'cs_02_b',
        texto:
          'Le mandas un mensaje diciendo "espero que estés bien" y lo dejas en paz.',
        esOptima: false,
        feedback:
          'El mensaje muestra consideración, pero la distancia puede no ser suficiente cuando alguien está pasando por un momento difícil. Bisquerra señala que la presencia física y la escucha activa tienen un impacto emocional significativamente mayor que los mensajes digitales en situaciones de vulnerabilidad.',
        xpOtorgado: 25,
      },
      {
        id: 'cs_02_c',
        texto:
          'No haces nada porque no quieres ser entrometido y quizás él prefiere su espacio.',
        esOptima: false,
        // Racionalizar la inacción ante señales de malestar del otro puede ser una forma de evitación empática
        feedback:
          'Aunque respetar el espacio es importante, Bisquerra señala que la competencia social incluye la capacidad de leer señales no verbales de necesidad y actuar con sensibilidad. La inacción basada en suposiciones puede dejar a alguien sin el apoyo que necesita.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: 'puente_empatico',
  },

  // ─── NIVEL 5: BIENESTAR ──────────────────────────────────────────────────
  {
    id: 'bi_01',
    titulo: 'El semestre que se acumula',
    descripcion: 'Diseña hábitos de bienestar en medio de la presión académica.',
    escenario:
      'Estás en la semana 10 del semestre, con dos proyectos finales, un parcial y una presentación en los próximos 12 días. Te das cuenta de que llevas semanas durmiendo 5 horas, comiendo mal y sin hacer ninguna actividad física. Tu rendimiento empezó a bajar.',
    nivel: 5,
    competencia: 'bienestar',
    opciones: [
      {
        id: 'bi_01_a',
        texto:
          'Diseño un plan semanal que incluya al menos 7 horas de sueño, 30 minutos de ejercicio en días alternos y pausas activas de 10 minutos cada 2 horas de estudio. Reconozco que cuidarme no es tiempo perdido sino inversión en rendimiento.',
        esOptima: true,
        // Bisquerra: el bienestar no es un lujo sino una condición para el funcionamiento óptimo
        feedback:
          'Perspectiva integral del bienestar. Bisquerra, apoyado en la neurociencia del aprendizaje, subraya que el sueño, la actividad física y las pausas no compiten con el rendimiento académico sino que lo potencian, especialmente en períodos de alta demanda cognitiva.',
        xpOtorgado: 50,
      },
      {
        id: 'bi_01_b',
        texto:
          'Decides resistir hasta que pasen los exámenes y luego descansar cuando todo haya terminado.',
        esOptima: false,
        feedback:
          'La estrategia de "aguantar y luego descansar" genera una deuda de sueño y estrés que afecta el rendimiento precisamente cuando más se necesita. Bisquerra señala que el bienestar sostenido requiere hábitos continuos, no recuperaciones esporádicas.',
        xpOtorgado: 25,
      },
      {
        id: 'bi_01_c',
        texto:
          'Decides eliminar el ejercicio y las actividades de ocio para tener más tiempo de estudio.',
        esOptima: false,
        // Sacrificar el bienestar físico y el ocio tiene efectos contraproducentes en la cognición
        feedback:
          'Eliminar el movimiento físico y el ocio no aumenta la productividad real: reduce la consolidación de memoria, aumenta el cortisol y disminuye la creatividad. Bisquerra cita evidencia consistente que muestra que el bienestar físico y emocional son precondiciones del aprendizaje efectivo.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: undefined,
  },
  {
    id: 'bi_02',
    titulo: 'El propósito detrás de la carrera',
    descripcion: 'Reconecta con tu motivación y sentido de propósito académico.',
    escenario:
      'Llevas dos años en tu carrera y cada vez te cuesta más levantarte motivado para ir a clases. No es que las materias sean imposibles, es que te preguntas para qué todo esto. Un profesor te pregunta en clase por qué elegiste esta carrera y te quedas sin respuesta.',
    nivel: 5,
    competencia: 'bienestar',
    opciones: [
      {
        id: 'bi_02_a',
        texto:
          'Tomo el momento como una invitación a la reflexión. Busco un espacio tranquilo para escribir mis valores, mis fortalezas y qué tipo de impacto quiero tener en el mundo. Si necesito apoyo, busco orientación profesional.',
        esOptima: true,
        // Bisquerra: el bienestar incluye el sentido de propósito y la capacidad de construir una vida significativa
        feedback:
          'Respuesta que activa la búsqueda de propósito. Bisquerra, siguiendo a Seligman, incluye el "sentido" (meaning) como uno de los pilares del bienestar. La reflexión sobre valores y fortalezas personales es una herramienta potente para reconectar con la motivación intrínseca.',
        xpOtorgado: 50,
      },
      {
        id: 'bi_02_b',
        texto:
          'Te dices a ti mismo que esto es temporal y que la motivación volverá sola.',
        esOptima: false,
        feedback:
          'Esperar que la motivación regrese sin intervención puede funcionar en casos de baja temporal, pero cuando la desconexión de propósito es profunda requiere acción reflexiva. Bisquerra señala que el bienestar no es un estado pasivo sino el resultado de acciones intencionales.',
        xpOtorgado: 25,
      },
      {
        id: 'bi_02_c',
        texto:
          'Decides que lo mejor es dejar la universidad porque claramente no es para ti.',
        esOptima: false,
        // Decisión irreversible tomada desde un estado emocional de bajo bienestar sin reflexión
        feedback:
          'Tomar decisiones vitales importantes desde un estado de baja motivación y desconexión de propósito raramente lleva a resultados satisfactorios. Bisquerra recomienda explorar el problema desde múltiples ángulos (valores, recursos, apoyos) antes de tomar decisiones de alto impacto.',
        xpOtorgado: 10,
      },
    ],
    insigniaDesbloqueada: 'arquitecto_del_bienestar',
  },
];
