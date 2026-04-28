import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EstadoJuego, RegistroDiario } from '../types';
import { MISIONES } from '../data/misiones';
import { INSIGNIAS } from '../data/insignias';

/**
 * Acciones disponibles en el store del juego
 * Cada acción implementa lógica de gamificación basada en el modelo SEL de Bisquerra
 */
interface AccionesJuego {
  completarMision: (misionId: string, opcionId: string) => void;
  registrarDiario: (emoji: string, nota: string, etiquetas: string[]) => void;
  calcularNivel: (xp: number) => number;
  verificarInsignias: () => void;
  actualizarRacha: () => void;
  setNombreUsuario: (nombre: string) => void;
  resetearJuego: () => void;
}

type StoreJuego = EstadoJuego & AccionesJuego;

/**
 * Estado inicial del juego para un nuevo usuario
 */
const estadoInicial: EstadoJuego = {
  nombreUsuario: 'Explorador',
  xpTotal: 0,
  nivel: 1,
  xpParaSiguienteNivel: 200,
  rachaActual: 0,
  misionesCompletadas: [],
  insigniasObtenidas: [],
  registrosDiarios: [],
  ultimoRegistro: null,
};

/**
 * Calcula el nivel basado en el XP total
 * Fórmula: nivel = Math.floor(xp / 200) + 1, máximo nivel 5
 * Bisquerra: la progresión gradual refuerza la motivación intrínseca
 */
function calcularNivelFn(xp: number): number {
  return Math.min(Math.floor(xp / 200) + 1, 5);
}

/**
 * Calcula el XP necesario para el siguiente nivel
 */
function calcularXpSiguienteNivel(nivel: number): number {
  return 200 * nivel;
}

/**
 * Verifica si una fecha ISO representa el día de hoy
 */
function esHoy(fechaISO: string): boolean {
  const hoy = new Date().toDateString();
  const fecha = new Date(fechaISO).toDateString();
  return hoy === fecha;
}

/**
 * Verifica si una fecha ISO representa el día de ayer
 */
function esAyer(fechaISO: string): boolean {
  const ayer = new Date();
  ayer.setDate(ayer.getDate() - 1);
  const fecha = new Date(fechaISO).toDateString();
  return ayer.toDateString() === fecha;
}

/**
 * Store global de EmoQuest con persistencia automática en AsyncStorage
 * Implementa el modelo de gamificación SEL basado en Bisquerra
 */
export const useGameStore = create<StoreJuego>()(
  persist(
    (set, get) => ({
      ...estadoInicial,

      /**
       * Completa una misión y otorga XP
       * Verifica si se desbloquea alguna insignia tras la misión
       */
      completarMision: (misionId: string, opcionId: string) => {
        const estado = get();

        // Evitar completar la misma misión dos veces
        if (estado.misionesCompletadas.includes(misionId)) return;

        const mision = MISIONES.find((m) => m.id === misionId);
        if (!mision) return;

        const opcion = mision.opciones.find((o) => o.id === opcionId);
        if (!opcion) return;

        const nuevoXP = estado.xpTotal + opcion.xpOtorgado;
        const nuevoNivel = calcularNivelFn(nuevoXP);
        const nuevoXPSiguiente = calcularXpSiguienteNivel(nuevoNivel);
        const nuevasMisionesCompletadas = [
          ...estado.misionesCompletadas,
          misionId,
        ];

        set({
          xpTotal: nuevoXP,
          nivel: nuevoNivel,
          xpParaSiguienteNivel: nuevoXPSiguiente,
          misionesCompletadas: nuevasMisionesCompletadas,
        });

        // Verificar insignias después de actualizar el estado
        get().verificarInsignias();
      },

      /**
       * Registra una entrada en el diario emocional
       * Actualiza la racha y otorga XP por el registro
       * Bisquerra: el registro emocional diario desarrolla la conciencia emocional sostenida
       */
      registrarDiario: (emoji: string, nota: string, etiquetas: string[]) => {
        const estado = get();
        const hoyISO = new Date().toISOString();

        // Evitar múltiples registros en el mismo día
        if (estado.ultimoRegistro && esHoy(estado.ultimoRegistro)) return;

        // XP base por registro diario: 20 puntos
        const xpDiario = 20;
        const nuevoXP = estado.xpTotal + xpDiario;
        const nuevoNivel = calcularNivelFn(nuevoXP);

        const nuevoRegistro: RegistroDiario = {
          fecha: hoyISO,
          emojiSeleccionado: emoji,
          nota,
          etiquetas,
          xpOtorgado: xpDiario,
        };

        // Calcular nueva racha
        let nuevaRacha = estado.rachaActual;
        if (estado.ultimoRegistro === null) {
          nuevaRacha = 1;
        } else if (esAyer(estado.ultimoRegistro)) {
          nuevaRacha = estado.rachaActual + 1;
        } else {
          // Rompió la racha
          nuevaRacha = 1;
        }

        set({
          xpTotal: nuevoXP,
          nivel: nuevoNivel,
          xpParaSiguienteNivel: calcularXpSiguienteNivel(nuevoNivel),
          rachaActual: nuevaRacha,
          ultimoRegistro: hoyISO,
          registrosDiarios: [...estado.registrosDiarios, nuevoRegistro],
        });

        // Verificar insignias (especialmente la de racha "Constante")
        get().verificarInsignias();
      },

      /**
       * Calcula el nivel correspondiente a un XP dado
       * Expuesto para uso en componentes sin modificar el estado
       */
      calcularNivel: (xp: number): number => calcularNivelFn(xp),

      /**
       * Verifica todas las condiciones de insignias y desbloquea las que se cumplan
       * Bisquerra: el reconocimiento de logros refuerza la motivación y la autoeficacia
       */
      verificarInsignias: () => {
        const estado = get();
        const nuevasInsignias = [...estado.insigniasObtenidas];
        let huboNuevaInsignia = false;

        for (const insignia of INSIGNIAS) {
          // Si ya tiene la insignia, saltarla
          if (nuevasInsignias.includes(insignia.id)) continue;

          if (insignia.competencia === 'general') {
            // Insignia "Constante": requiere racha de N días
            if (estado.rachaActual >= insignia.misionesRequeridas) {
              nuevasInsignias.push(insignia.id);
              huboNuevaInsignia = true;
            }
          } else {
            // Contar misiones completadas de la competencia de esta insignia
            const misionesDeCompetencia = MISIONES.filter(
              (m) => m.competencia === insignia.competencia
            );
            const misionesCompletadasDeCompetencia =
              misionesDeCompetencia.filter((m) =>
                estado.misionesCompletadas.includes(m.id)
              );

            if (
              misionesCompletadasDeCompetencia.length >=
              insignia.misionesRequeridas
            ) {
              nuevasInsignias.push(insignia.id);
              huboNuevaInsignia = true;
            }
          }
        }

        if (huboNuevaInsignia) {
          set({ insigniasObtenidas: nuevasInsignias });
        }
      },

      /**
       * Actualiza la racha verificando la fecha del último registro
       * Llamado externamente para sincronizar la racha al abrir la app
       */
      actualizarRacha: () => {
        const estado = get();
        if (!estado.ultimoRegistro) return;

        // Si el último registro no es de hoy ni de ayer, se reinicia la racha
        if (!esHoy(estado.ultimoRegistro) && !esAyer(estado.ultimoRegistro)) {
          set({ rachaActual: 0 });
        }
      },

      /**
       * Actualiza el nombre de usuario
       */
      setNombreUsuario: (nombre: string) => {
        set({ nombreUsuario: nombre });
      },

      /**
       * Reinicia el estado del juego (útil para testing y nueva partida)
       */
      resetearJuego: () => {
        set(estadoInicial);
      },
    }),
    {
      name: 'emoquest-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
