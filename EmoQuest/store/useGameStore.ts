import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { EstadoJuego, RegistroDiario } from '../types';
import { misiones } from '../data/misiones';
import { insignias } from '../data/insignias';
import { NIVEL_MAXIMO, XP_POR_NIVEL, XP_DIARIO } from '../constants/game';
import { obtenerFechaLocal } from '../utils/fecha';
import {
  obtenerProgreso,
  crearProgresoInicial,
  guardarProgreso,
  type ProgresoRemoto,
} from '../services/progresoService';
import { obtenerRegistrosDiario, guardarRegistroDiario } from '../services/diarioService';

interface EstadoSync {
  uid: string | null;
  sincronizando: boolean;
  errorSync: string | null;
}

interface AccionesJuego {
  completarMision: (misionId: string, opcionId: string) => void;
  registrarDiario: (emoji: string, nota: string, etiquetas: string[]) => void;
  calcularNivel: (xp: number) => number;
  verificarInsignias: () => void;
  actualizarRacha: () => void;
  setNombreUsuario: (nombre: string) => void;
  reiniciarJuego: () => void;
  // Trae (o sube por primera vez) el progreso de esta cuenta desde Firestore.
  // Se llama una vez por inicio de sesión; ver context/AuthContext.tsx.
  vincularSesion: (uid: string) => Promise<void>;
}

type GameStore = EstadoJuego & EstadoSync & AccionesJuego;

const estadoInicial: EstadoJuego = {
  nombreUsuario: 'Explorador',
  xpTotal: 0,
  nivel: 1,
  xpParaSiguienteNivel: XP_POR_NIVEL,
  rachaActual: 0,
  misionesCompletadas: [],
  insigniasObtenidas: [],
  registrosDiarios: [],
  ultimoRegistro: null,
  respuestasMisiones: {},
};

const estadoSyncInicial: EstadoSync = {
  uid: null,
  sincronizando: false,
  errorSync: null,
};

const calcularNivelFn = (xp: number): number => {
  // Fórmula: nivel = floor(xp / XP_POR_NIVEL) + 1, máximo nivel 5
  return Math.min(Math.floor(xp / XP_POR_NIVEL) + 1, NIVEL_MAXIMO);
};

const xpParaSiguienteNivelFn = (nivel: number): number => {
  return nivel * XP_POR_NIVEL;
};

const aplicarXP = (xpActual: number): Pick<EstadoJuego, 'xpTotal' | 'nivel' | 'xpParaSiguienteNivel'> => {
  const nuevoNivel = calcularNivelFn(xpActual);
  return {
    xpTotal: xpActual,
    nivel: nuevoNivel,
    xpParaSiguienteNivel: xpParaSiguienteNivelFn(nuevoNivel),
  };
};

// Función pura: dado el último registro y la racha actual, calcula la nueva racha.
// Aislada del store para poder calcularla ANTES de sobrescribir ultimoRegistro.
const calcularNuevaRacha = (rachaActual: number, ultimoRegistro: string | null, hoy: string): number => {
  if (!ultimoRegistro) return 1;
  if (ultimoRegistro === hoy) return rachaActual;

  const fechaHoy = new Date(`${hoy}T00:00:00`);
  const ayer = new Date(fechaHoy);
  ayer.setDate(ayer.getDate() - 1);
  const fechaAyer = obtenerFechaLocal(ayer);

  return ultimoRegistro === fechaAyer ? rachaActual + 1 : 1;
};

// Arma el objeto que se sube a Firestore a partir del estado completo del store.
const extraerProgresoRemoto = (state: GameStore): ProgresoRemoto => ({
  nombreUsuario: state.nombreUsuario,
  xpTotal: state.xpTotal,
  nivel: state.nivel,
  xpParaSiguienteNivel: state.xpParaSiguienteNivel,
  rachaActual: state.rachaActual,
  misionesCompletadas: state.misionesCompletadas,
  insigniasObtenidas: state.insigniasObtenidas,
  respuestasMisiones: state.respuestasMisiones,
  ultimoRegistro: state.ultimoRegistro,
});

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...estadoInicial,
      ...estadoSyncInicial,

      calcularNivel: (xp: number) => calcularNivelFn(xp),

      // Bisquerra: la retroalimentación inmediata cierra el ciclo de aprendizaje emocional
      completarMision: (misionId: string, opcionId: string) => {
        const state = get();
        if (state.misionesCompletadas.includes(misionId)) return;

        const mision = misiones.find((m) => m.id === misionId);
        if (!mision) return;

        const opcion = mision.opciones.find((o) => o.id === opcionId);
        if (!opcion) return;

        const nuevoXP = state.xpTotal + opcion.xpOtorgado;

        set({
          ...aplicarXP(nuevoXP),
          misionesCompletadas: [...state.misionesCompletadas, misionId],
          respuestasMisiones: { ...state.respuestasMisiones, [misionId]: opcionId },
        });

        get().verificarInsignias();

        const { uid } = get();
        if (uid) {
          guardarProgreso(uid, extraerProgresoRemoto(get())).catch(() => {
            set({ errorSync: 'No se pudo guardar tu progreso en la nube. Se guardó en el dispositivo.' });
          });
        }
      },

      registrarDiario: (emoji: string, nota: string, etiquetas: string[]) => {
        const state = get();
        const hoy = obtenerFechaLocal();

        const yaRegistroHoy = state.registrosDiarios.some(
          (r) => r.fecha === hoy
        );
        if (yaRegistroHoy) return;
        const nuevoRegistro: RegistroDiario = {
          fecha: hoy,
          emojiSeleccionado: emoji,
          nota,
          etiquetas,
          xpOtorgado: XP_DIARIO,
        };

        const nuevoXP = state.xpTotal + XP_DIARIO;
        const nuevaRacha = calcularNuevaRacha(state.rachaActual, state.ultimoRegistro, hoy);

        set({
          registrosDiarios: [...state.registrosDiarios, nuevoRegistro],
          ...aplicarXP(nuevoXP),
          ultimoRegistro: hoy,
          rachaActual: nuevaRacha,
        });

        get().verificarInsignias();

        const { uid } = get();
        if (uid) {
          guardarRegistroDiario(uid, nuevoRegistro).catch(() => {
            set({ errorSync: 'No se pudo guardar tu registro del diario en la nube. Se guardó en el dispositivo.' });
          });
          guardarProgreso(uid, extraerProgresoRemoto(get())).catch(() => {
            set({ errorSync: 'No se pudo guardar tu progreso en la nube. Se guardó en el dispositivo.' });
          });
        }
      },

      // Octalysis CD2: la racha visible crea momentum y motivación continua
      actualizarRacha: () => {
        const state = get();
        const hoy = obtenerFechaLocal();
        set({ rachaActual: calcularNuevaRacha(state.rachaActual, state.ultimoRegistro, hoy) });
      },

      verificarInsignias: () => {
        const state = get();
        const nuevasInsignias = insignias
          .filter((i) => !state.insigniasObtenidas.includes(i.id))
          .filter((insignia) => {
            if (insignia.competencia === 'general') {
              return state.rachaActual >= insignia.misionesRequeridas;
            } else {
              const completadas = misiones.filter(
                (m) => m.competencia === insignia.competencia && state.misionesCompletadas.includes(m.id)
              ).length;
              return completadas >= insignia.misionesRequeridas;
            }
          })
          .map((i) => i.id);

        if (nuevasInsignias.length > 0) {
          set({ insigniasObtenidas: [...state.insigniasObtenidas, ...nuevasInsignias] });
        }
      },

      setNombreUsuario: (nombre: string) => {
        set({ nombreUsuario: nombre });

        const { uid } = get();
        if (uid) {
          guardarProgreso(uid, { nombreUsuario: nombre }).catch(() => {
            set({ errorSync: 'No se pudo guardar el nombre en la nube.' });
          });
        }
      },

      reiniciarJuego: () => {
        set({ ...estadoInicial, ...estadoSyncInicial });
      },

      vincularSesion: async (uid: string) => {
        set({ sincronizando: true, errorSync: null, uid });
        try {
          const remoto = await obtenerProgreso(uid);

          if (remoto) {
            // Ya existe progreso en la nube para esta cuenta (pudo haberse creado
            // desde otro dispositivo): ese es el que manda.
            const registrosDiarios = await obtenerRegistrosDiario(uid);
            set({ ...remoto, registrosDiarios, uid });
          } else {
            // Primer inicio de sesión de esta cuenta y todavía no hay nada en la
            // nube: subimos lo que haya localmente (por ejemplo, progreso hecho
            // antes de registrarse) como punto de partida.
            const progresoLocal = extraerProgresoRemoto(get());
            await crearProgresoInicial(uid, progresoLocal);
            const registrosDiarios = get().registrosDiarios;
            for (const registro of registrosDiarios) {
              await guardarRegistroDiario(uid, registro);
            }
          }
        } catch {
          set({ errorSync: 'No se pudo sincronizar con la nube. Revisa tu conexión e inténtalo de nuevo.' });
        } finally {
          set({ sincronizando: false });
        }
      },
    }),
    {
      name: 'emoquest-storage',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      migrate: (persistedState) => persistedState as GameStore,
    }
  )
);
