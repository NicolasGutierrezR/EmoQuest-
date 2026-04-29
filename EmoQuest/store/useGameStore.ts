import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { EstadoJuego, RegistroDiario } from '../types';
import { misiones } from '../data/misiones';
import { insignias } from '../data/insignias';

// Octalysis CD2: el progreso visible sostiene la motivación intrínseca
// Nivel máximo: 5 (modelo pentagonal de Bisquerra — cinco competencias SEL)
const NIVEL_MAXIMO = 5;
const XP_POR_NIVEL = 200;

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
  return nivel * XP_POR_NIVEL;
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
        const nuevoNivel = calcularNivelFn(nuevoXP);
        const nuevoXPSiguiente = xpParaSiguienteNivelFn(nuevoNivel);
        const nuevasMisiones = [...state.misionesCompletadas, misionId];

        set({
          xpTotal: nuevoXP,
          nivel: nuevoNivel,
          xpParaSiguienteNivel: nuevoXPSiguiente,
          misionesCompletadas: nuevasMisiones,
        });

        // Verificar insignias después de completar la misión
        get().verificarInsignias();
      },

      registrarDiario: (emoji: string, nota: string, etiquetas: string[]) => {
        const state = get();
        const hoy = new Date().toISOString().split('T')[0];

        // No registrar dos veces en el mismo día
        const yaRegistroHoy = state.registrosDiarios.some(
          (r) => r.fecha === hoy
        );
        if (yaRegistroHoy) return;

        const xpDiario = 20; // XP fijo por registro diario
        const nuevoRegistro: RegistroDiario = {
          fecha: hoy,
          emojiSeleccionado: emoji,
          nota,
          etiquetas,
          xpOtorgado: xpDiario,
        };

        const nuevoXP = state.xpTotal + xpDiario;
        const nuevoNivel = calcularNivelFn(nuevoXP);

        set({
          registrosDiarios: [...state.registrosDiarios, nuevoRegistro],
          xpTotal: nuevoXP,
          nivel: nuevoNivel,
          xpParaSiguienteNivel: xpParaSiguienteNivelFn(nuevoNivel),
          ultimoRegistro: hoy,
        });

        // Actualizar racha después de registrar
        get().actualizarRacha();
        get().verificarInsignias();
      },

      // Octalysis CD2: la racha visible crea momentum y motivación continua
      actualizarRacha: () => {
        const state = get();
        const hoy = new Date().toISOString().split('T')[0];
        const ayer = new Date(Date.now() - 86400000).toISOString().split('T')[0];

        if (!state.ultimoRegistro) {
          set({ rachaActual: 1 });
          return;
        }

        if (state.ultimoRegistro === ayer) {
          // Último registro fue ayer → incrementar racha
          set({ rachaActual: state.rachaActual + 1 });
        } else if (state.ultimoRegistro === hoy) {
          // Ya registró hoy → no cambiar racha
        } else {
          // Más de un día de diferencia → reiniciar racha
          set({ rachaActual: 1 });
        }
      },

      verificarInsignias: () => {
        const state = get();
        const nuevasInsignias: string[] = [...state.insigniasObtenidas];

        insignias.forEach((insignia) => {
          if (nuevasInsignias.includes(insignia.id)) return;

          if (insignia.competencia === 'general') {
            // Insignia "Constante": racha de 5 días en el diario
            if (state.rachaActual >= insignia.misionesRequeridas) {
              nuevasInsignias.push(insignia.id);
            }
          } else {
            // Insignias por competencia SEL: contar misiones completadas de esa competencia
            const misionesDeCompetencia = misiones.filter(
              (m) => m.competencia === insignia.competencia
            );
            const completadasDeCompetencia = misionesDeCompetencia.filter(
              (m) => state.misionesCompletadas.includes(m.id)
            );
            if (completadasDeCompetencia.length >= insignia.misionesRequeridas) {
              nuevasInsignias.push(insignia.id);
            }
          }
        });

        if (nuevasInsignias.length !== state.insigniasObtenidas.length) {
          set({ insigniasObtenidas: nuevasInsignias });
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
