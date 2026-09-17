import type { Mision } from '../types';

// Banco de misiones situacionales universitarias basado en el modelo SEL de Bisquerra
// SDT (Deci & Ryan): la autonomía en la elección refuerza la motivación intrínseca
export const misiones: Mision[] = [
  // ─── Nivel 1: Conciencia Emocional ──────────────────────────────────────────
  {
    id: 'ce_01',
    titulo: 'El examen inesperado',
    descripcion: 'Reconoce lo que sientes antes de actuar.',
    escenario:
      'Llegas al salón y el profesor anuncia un examen sorpresa. Sientes una ola de calor en el pecho y tus manos empiezan a sudar. Tus compañeros a tu alrededor se ven igual de sorprendidos. ¿Cómo identificas y gestionas lo que estás sintiendo en ese momento?',
    nivel: 1,
    competencia: 'conciencia_emocional',
    insigniaDesbloqueada: 'explorador_interior',
    opciones: [
      {
        id: 'ce_01_a',
        texto: 'Hago una pausa, respiro y me digo: "Siento ansiedad, es normal. Voy a hacer lo que pueda con lo que sé."',
        esOptima: true,
        feedback:
          'Excelente. Bisquerra señala que nombrar la emoción reduce su intensidad (etiquetado emocional). Al reconocer la ansiedad como tal, activas la corteza prefrontal y recuperas capacidad de respuesta adaptativa.',
        xpOtorgado: 50,
      },
      {
        id: 'ce_01_b',
        texto: 'Ignoro la sensación y me concentro en recordar el tema.',
        esOptima: false,
        feedback:
          'Intentar ignorar la emoción puede ser funcional a corto plazo, pero Bisquerra advierte que la supresión emocional sostenida genera mayor estrés. Identificar la emoción antes de actuar es más eficaz.',
        xpOtorgado: 25,
      },
      {
        id: 'ce_01_c',
        texto: 'Me bloqueo, cierro el cuaderno y pienso que voy a reprobar.',
        esOptima: false,
        feedback:
          'Este patrón refleja una fusión cognitiva con la emoción: la confundes con una certeza sobre el futuro. La conciencia emocional implica observar la emoción sin identificarte con ella.',
        xpOtorgado: 10,
      },
    ],
  },
  {
    id: 'ce_02',
    titulo: 'El comentario que duele',
    descripcion: 'Identifica tu reacción emocional ante la crítica.',
    escenario:
      'Durante la sustentación de tu trabajo en clase, un compañero dice en voz alta: "Ese análisis está muy superficial." El profesor y el resto de la clase lo escuchan. Sientes algo fuerte en el pecho. ¿Qué haces?',
    nivel: 1,
    competencia: 'conciencia_emocional',
    insigniaDesbloqueada: 'explorador_interior',
    opciones: [
      {
        id: 'ce_02_a',
        texto: 'Reconozco que siento vergüenza y enojo simultáneamente, y me doy un segundo antes de responder.',
        esOptima: true,
        feedback:
          'Bisquerra distingue entre emociones primarias (enojo) y secundarias (vergüenza). Reconocer ambas simultáneamente es un signo de conciencia emocional avanzada que evita reacciones impulsivas.',
        xpOtorgado: 50,
      },
      {
        id: 'ce_02_b',
        texto: 'Respondo de inmediato defendiendo mi trabajo con argumentos.',
        esOptima: false,
        feedback:
          'Defender tu trabajo es positivo, pero hacerlo sin una pausa reflexiva puede mezclar argumentos con carga emocional. Un segundo de conciencia emocional fortalece la calidad de la respuesta.',
        xpOtorgado: 25,
      },
      {
        id: 'ce_02_c',
        texto: 'Me quedo callado/a y siento que todos me están juzgando mal.',
        esOptima: false,
        feedback:
          'El silencio defensivo puede estar ocultando una interpretación catastrófica. La conciencia emocional implica distinguir lo que sientes de lo que interpretas que otras personas piensan.',
        xpOtorgado: 10,
      },
    ],
  },

  // ─── Nivel 2: Regulación Emocional ──────────────────────────────────────────
  {
    id: 're_01',
    titulo: 'La noche antes del parcial',
    descripcion: 'Gestiona el estrés sin bloquearte.',
    escenario:
      'Son las 11 p.m. del día antes de tu parcial más difícil del semestre. Llevas horas estudiando y sientes que no recuerdas nada. El agotamiento y la angustia te dominan. ¿Qué estrategia de regulación emocional aplicas?',
    nivel: 2,
    competencia: 'regulacion_emocional',
    insigniaDesbloqueada: 'regulador_sereno',
    opciones: [
      {
        id: 're_01_a',
        texto: 'Hago una pausa de 10 minutos: camino, respiro profundo y me digo que el descanso también es estudiar.',
        esOptima: true,
        feedback:
          'Bisquerra clasifica la reevaluación cognitiva y las técnicas de relajación como estrategias de regulación emocional de alta eficacia. El descanso activo activa la consolidación de memoria y reduce el cortisol.',
        xpOtorgado: 50,
      },
      {
        id: 're_01_b',
        texto: 'Me tomo un café y sigo estudiando sin parar para aprovechar el tiempo.',
        esOptima: false,
        feedback:
          'Continuar sin pausa puede funcionar por un tiempo, pero la fatiga cognitiva reduce la retención. Bisquerra señala que regular las emociones incluye reconocer los límites físicos del cuerpo.',
        xpOtorgado: 25,
      },
      {
        id: 're_01_c',
        texto: 'Cierro los libros y me voy a dormir diciéndome que ya no tiene remedio.',
        esOptima: false,
        feedback:
          'Rendirse completamente ante la angustia refleja una baja tolerancia a la frustración. La regulación emocional no implica eliminar el malestar, sino gestionarlo para poder seguir funcionando.',
        xpOtorgado: 10,
      },
    ],
  },
  {
    id: 're_02',
    titulo: 'El conflicto en el grupo de trabajo',
    descripcion: 'Regula tu enojo para comunicarte mejor.',
    escenario:
      'Tu compañero de proyecto no ha entregado su parte y el plazo es mañana. Llevas semanas siendo el único que trabaja. Cuando se lo mencionas, él te dice que "estás exagerando". Sientes una ola de enojo.',
    nivel: 2,
    competencia: 'regulacion_emocional',
    insigniaDesbloqueada: 'regulador_sereno',
    opciones: [
      {
        id: 're_02_a',
        texto: 'Respiro, nombro mentalmente mi enojo y le digo calmadamente: "Necesito que hablemos sobre la distribución del trabajo."',
        esOptima: true,
        feedback:
          'Bisquerra describe este proceso como regulación a través de la comunicación asertiva. Al nombrar la emoción internamente, reduces su intensidad antes de expresarla, logrando un diálogo más productivo.',
        xpOtorgado: 50,
      },
      {
        id: 're_02_b',
        texto: 'Le envío un mensaje escrito para evitar confrontarme cara a cara y no decir algo de lo que me arrepienta.',
        esOptima: false,
        feedback:
          'El canal escrito puede reducir la impulsividad, pero también puede generar malentendidos. Es una estrategia funcional parcial; la comunicación directa regulada es más efectiva a largo plazo.',
        xpOtorgado: 25,
      },
      {
        id: 're_02_c',
        texto: 'Le grito que es un irresponsable y que nunca más trabajo con él.',
        esOptima: false,
        feedback:
          'La descarga emocional sin regulación puede generar alivio momentáneo, pero deteriora la relación y el ambiente de trabajo. Bisquerra señala que la expresión descontrolada no es lo mismo que la expresión sana de emociones.',
        xpOtorgado: 10,
      },
    ],
  },

  // ─── Nivel 3: Autonomía Emocional ───────────────────────────────────────────
  {
    id: 'ae_01',
    titulo: 'La presión del grupo',
    descripcion: 'Actúa desde tus valores aunque el grupo piense diferente.',
    escenario:
      'Tus amigos quieren que copies en el parcial usando notas guardadas en el celular. Todos lo van a hacer y te dicen que "no seas intenso/a". Sientes la presión de pertenecer al grupo pero sabes que no está bien. ¿Qué decides?',
    nivel: 3,
    competencia: 'autonomia_emocional',
    insigniaDesbloqueada: 'capitan_de_mi_mismo',
    opciones: [
      {
        id: 'ae_01_a',
        texto: 'Les digo que entiendo su decisión pero que yo prefiero no hacerlo; presento con lo que sé y acepto la consecuencia.',
        esOptima: true,
        feedback:
          'Bisquerra define la autonomía emocional como la capacidad de tomar decisiones alineadas con los propios valores frente a la presión social. SDT (Deci & Ryan): actuar desde valores internos fortalece la motivación intrínseca.',
        xpOtorgado: 50,
      },
      {
        id: 'ae_01_b',
        texto: 'No copio, pero tampoco digo nada para no crear conflicto con mis amigos.',
        esOptima: false,
        feedback:
          'Respetar tus valores es positivo, pero el silencio puede generar tensión interna por no ser auténtico/a con tu grupo. Bisquerra señala que la autonomía emocional incluye la autenticidad relacional.',
        xpOtorgado: 25,
      },
      {
        id: 'ae_01_c',
        texto: 'Copio porque si no, mis amigos se van a molestar conmigo.',
        esOptima: false,
        feedback:
          'Actuar en contra de los propios valores para conservar la aprobación del grupo es lo opuesto a la autonomía emocional. Bisquerra llama a esto "heteronomía": depender de otros para definir lo correcto.',
        xpOtorgado: 10,
      },
    ],
  },
  {
    id: 'ae_02',
    titulo: 'El camino propio',
    descripcion: 'Toma decisiones sobre tu futuro desde tu propio criterio.',
    escenario:
      'Tus padres insisten en que estudies una especialización que no te interesa porque "da más plata". Sientes el peso de sus expectativas, pero tienes otro proyecto de vida en mente. ¿Cómo manejas esta situación?',
    nivel: 3,
    competencia: 'autonomia_emocional',
    insigniaDesbloqueada: 'capitan_de_mi_mismo',
    opciones: [
      {
        id: 'ae_02_a',
        texto: 'Escucho su perspectiva con respeto, pero les comunico claramente cuál es mi proyecto de vida y por qué.',
        esOptima: true,
        feedback:
          'Bisquerra destaca la autogestión de las emociones en las relaciones de autoridad como componente de la autonomía emocional. SDT: identificar los propios valores y defenderlos asertivamente sostiene la motivación.',
        xpOtorgado: 50,
      },
      {
        id: 'ae_02_b',
        texto: 'Por ahora acepto lo que quieren pero planeo cambiar de rumbo cuando tenga más independencia económica.',
        esOptima: false,
        feedback:
          'Posponer la autenticidad puede ser una estrategia válida de adaptación contextual, pero Bisquerra señala que la postergación prolongada de los propios valores genera frustración y pérdida de motivación.',
        xpOtorgado: 25,
      },
      {
        id: 'ae_02_c',
        texto: 'Acepto sin decir nada porque no quiero defraudarlos ni crear problemas en casa.',
        esOptima: false,
        feedback:
          'Ceder completamente ante las expectativas externas limita el desarrollo de la identidad propia. La autonomía emocional no implica ignorar a los demás, sino dialogar desde un sentido claro de quién eres.',
        xpOtorgado: 10,
      },
    ],
  },

  // ─── Nivel 4: Competencia Social ────────────────────────────────────────────
  {
    id: 'cs_01',
    titulo: 'El compañero en crisis',
    descripcion: 'Ofrece apoyo empático sin perder tus límites.',
    escenario:
      'Un compañero con quien no eres muy cercano/a te escribe llorando: perdió una materia y dice que se siente un fracaso. No sabes bien qué decirle y tienes tu propio examen en una hora. ¿Qué haces?',
    nivel: 4,
    competencia: 'competencia_social',
    insigniaDesbloqueada: 'puente_empatico',
    opciones: [
      {
        id: 'cs_01_a',
        texto: 'Le respondo: "Lo siento mucho, eso duele. ¿Quieres que hablemos después de mi examen?" Y cumplo con ese compromiso.',
        esOptima: true,
        feedback:
          'Bisquerra define la competencia social como la capacidad de relacionarse con empatía y asertividad. Reconocer el dolor del otro, establecer un límite honesto y cumplirlo refleja una empatía genuina con responsabilidad.',
        xpOtorgado: 50,
      },
      {
        id: 'cs_01_b',
        texto: 'Le mando una serie de consejos motivacionales para animarlo/a.',
        esOptima: false,
        feedback:
          'Los consejos sin escuchar primero pueden hacer que alguien en crisis se sienta incomprendido/a. Bisquerra señala que la empatía requiere primero validar la emoción antes de ofrecer soluciones.',
        xpOtorgado: 25,
      },
      {
        id: 'cs_01_c',
        texto: 'Le digo que no puedo hablar porque tengo examen y punto.',
        esOptima: false,
        feedback:
          'Poner un límite sin reconocer el dolor del otro puede ser percibido como indiferencia. La competencia social implica establecer límites de manera empática, no ignorando la emoción de la otra persona.',
        xpOtorgado: 10,
      },
    ],
  },
  {
    id: 'cs_02',
    titulo: 'La exposición grupal',
    descripcion: 'Lidera con asertividad y respeto en equipo.',
    escenario:
      'En la exposición final del semestre, uno de tus compañeros empieza a hablar sobre partes que no le correspondían, tomando tiempo de los demás y generando confusión. El profesor nota el desorden. Tú eres el/la coordinador/a.',
    nivel: 4,
    competencia: 'competencia_social',
    insigniaDesbloqueada: 'puente_empatico',
    opciones: [
      {
        id: 'cs_02_a',
        texto: 'Intervengo serenamente: "Voy a retomar el hilo de la presentación para que podamos cubrir todos los puntos a tiempo."',
        esOptima: true,
        feedback:
          'Bisquerra describe la asertividad como la capacidad de expresar las propias necesidades sin agredir ni ceder. Una intervención directa y calma gestiona la situación sin exponer negativamente a tu compañero.',
        xpOtorgado: 50,
      },
      {
        id: 'cs_02_b',
        texto: 'Espero a que termine y después hablo con él/ella en privado.',
        esOptima: false,
        feedback:
          'La retroalimentación privada es valiosa, pero en este caso la situación activa necesita una intervención en tiempo real. Bisquerra distingue la empatía de la permisividad: a veces la ayuda al grupo requiere actuar.',
        xpOtorgado: 25,
      },
      {
        id: 'cs_02_c',
        texto: 'Le corto la palabra bruscamente diciéndole que ya habló suficiente.',
        esOptima: false,
        feedback:
          'Interrumpir de forma brusca resuelve el problema inmediato pero a costa de la relación y el clima grupal. La competencia social implica redirigir sin descalificar a las personas.',
        xpOtorgado: 10,
      },
    ],
  },

  // ─── Nivel 5: Bienestar ─────────────────────────────────────────────────────
  {
    id: 'bw_01',
    titulo: 'El fin de semestre',
    descripcion: 'Cuida tu bienestar en momentos de alta exigencia.',
    escenario:
      'Llevas tres semanas sin descansar bien: parciales, trabajo y compromisos personales se acumulan. Un amigo te invita a salir el viernes para "desconectarte", pero sientes culpa de no estudiar ese día. ¿Qué decides?',
    nivel: 5,
    competencia: 'bienestar',
    insigniaDesbloqueada: 'arquitecto_bienestar',
    opciones: [
      {
        id: 'bw_01_a',
        texto: 'Acepto la invitación conscientemente, organizo el tiempo restante de la semana y disfruto el descanso sin culpa.',
        esOptima: true,
        feedback:
          'Bisquerra integra el bienestar subjetivo como parte del modelo SEL: cultivar emociones positivas y el autocuidado no es un lujo, es una necesidad para sostener el rendimiento. El descanso programado es una decisión adaptativa.',
        xpOtorgado: 50,
      },
      {
        id: 'bw_01_b',
        texto: 'Voy a salir pero llevo apuntes por si acaso y reviso el celular cada rato.',
        esOptima: false,
        feedback:
          'Salir a medias no es descanso pleno ni estudio eficaz. Bisquerra señala que el bienestar requiere presencia y compromiso consciente con las actividades placenteras para que sean restauradoras.',
        xpOtorgado: 25,
      },
      {
        id: 'bw_01_c',
        texto: 'No salgo porque el deber siempre es primero y el descanso es para cuando acaben las obligaciones.',
        esOptima: false,
        feedback:
          'Postergar indefinidamente el bienestar genera agotamiento crónico. La competencia de bienestar implica reconocer que cuidarse es también una forma de rendir bien, no lo opuesto.',
        xpOtorgado: 10,
      },
    ],
  },
  {
    id: 'bw_02',
    titulo: 'Construyendo mi isla de calma',
    descripcion: 'Crea hábitos de bienestar sostenibles en la vida universitaria.',
    escenario:
      'Tu tutor te pregunta sobre tu rutina diaria. Notas que todo tu tiempo va a la universidad y no haces nada que genuinamente disfrutes. Te propone que identifiques al menos una actividad de bienestar para incorporar esta semana. ¿Cuál es tu enfoque?',
    nivel: 5,
    competencia: 'bienestar',
    insigniaDesbloqueada: 'arquitecto_bienestar',
    opciones: [
      {
        id: 'bw_02_a',
        texto: 'Identifico algo que genuinamente me recarga (no solo "es saludable") y agendo un espacio fijo para hacerlo esta semana.',
        esOptima: true,
        feedback:
          'Bisquerra habla del bienestar como un estado activo que se construye deliberadamente. La diferencia entre obligación y disfrute auténtico es clave: una actividad placentera elegida libremente activa emociones positivas sostenibles.',
        xpOtorgado: 50,
      },
      {
        id: 'bw_02_b',
        texto: 'Decido ir al gimnasio porque dicen que es bueno para el estrés, aunque no me guste mucho.',
        esOptima: false,
        feedback:
          'Elegir actividades basadas en lo que "se supone que es bueno" sin conexión personal reduce la adherencia. Bisquerra distingue bienestar hedónico (placer) y eudaimónico (sentido): lo ideal es que la actividad toque ambos.',
        xpOtorgado: 25,
      },
      {
        id: 'bw_02_c',
        texto: 'Espero a que terminen los parciales para pensar en eso; ahora no tengo tiempo.',
        esOptima: false,
        feedback:
          'Posponer el bienestar hasta las vacaciones es un ciclo que se repite indefinidamente. Bisquerra señala que el bienestar no es un destino sino un hábito cotidiano construido en pequeños momentos.',
        xpOtorgado: 10,
      },
    ],
  },
];
