import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { EstadoJuego, RegistroDiario } from '../types';
import { misiones } from '../data/misiones';
import { insignias } from '../data/insignias';
import { NIVEL_MAXIMO, XP_POR_NIVEL, XP_DIARIO } from '../constants/game';

interface AccionesJuego {
  completarMision: (misionId: string, opcionId: string) => void;
  registrarDiario: (emoji: string, nota: string, etiquetas: string[]) => void;
  calcularNivel: (xp: number) => number;
  verificarInsignias: () => void;
  actualizarRacha: () => void;
  setNombreUsuario: (nombre: string) => void;
  reiniciarJuego: () => void;
}

type GameStore = EstadoJuego & AccionesJuego;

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
};

const calcularNivelFn = (xp: number): number => {
  // Fórmula: nivel = floor(xp / 200) + 1, máximo nivel 5
  return Math.min(Math.floor(xp / XP_POR_NIVEL) + 1, NIVEL_MAXIMO);
};

const xpParaSiguienteNivelFn = (nivel: number): number => {
  return (nivel + 1) * XP_POR_NIVEL;
};

const aplicarXP = (xpActual: number): Pick<EstadoJuego, 'xpTotal' | 'nivel' | 'xpParaSiguienteNivel'> => {
  const nuevoNivel = calcularNivelFn(xpActual);
  return {
    xpTotal: xpActual,
    nivel: nuevoNivel,
    xpParaSiguienteNivel: xpParaSiguienteNivelFn(nuevoNivel),
  };
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...estadoInicial,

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
        });

        get().verificarInsignias();
      },

      registrarDiario: (emoji: string, nota: string, etiquetas: string[]) => {
        const state = get();
        const hoy = new Date().toISOString().split('T')[0];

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

        set({
          registrosDiarios: [...state.registrosDiarios, nuevoRegistro],
          ...aplicarXP(nuevoXP),
          ultimoRegistro: hoy,
        });

        get().actualizarRacha();
        get().verificarInsignias();
      },

      // Octalysis CD2: la racha visible crea momentum y motivación continua
      actualizarRacha: () => {
        const state = get();
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fechaHoy = hoy.toISOString().split('T')[0];

        const ayer = new Date(hoy);
        ayer.setDate(ayer.getDate() - 1);
        const fechaAyer = ayer.toISOString().split('T')[0];

        if (!state.ultimoRegistro) {
          set({ rachaActual: 1 });
          return;
        }

        if (state.ultimoRegistro === fechaAyer) {
          set({ rachaActual: state.rachaActual + 1 });
        } else if (state.ultimoRegistro !== fechaHoy) {
          set({ rachaActual: 1 });
        }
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
      },

      reiniciarJuego: () => {
        set(estadoInicial);
      },
    }),
    {
      name: 'emoquest-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
