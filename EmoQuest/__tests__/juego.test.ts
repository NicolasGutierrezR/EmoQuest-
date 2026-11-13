import { mockAlmacenamiento } from './setup';
import { useGameStore } from '../store/useGameStore';
import { misiones } from '../data/misiones';
import { insignias } from '../data/insignias';
import { obtenerFechaLocal } from '../utils/fecha';
import { XP_POR_NIVEL, XP_DIARIO, NIVEL_MAXIMO } from '../constants/game';
import * as progreso from '../services/progresoService';
import * as diario from '../services/diarioService';

const estado = () => useGameStore.getState();
const mProgreso = progreso as jest.Mocked<typeof progreso>;
const mDiario = diario as jest.Mocked<typeof diario>;

// Fija la hora del sistema (hora local) sin congelar las promesas.
const fijarFecha = (anio: number, mes: number, dia: number, hora = 12) => {
  jest.setSystemTime(new Date(anio, mes - 1, dia, hora, 0, 0));
};
const esperar = () => new Promise((r) => setImmediate(r));

beforeEach(() => {
  jest.useFakeTimers({ doNotFake: ['setImmediate', 'nextTick'] });
  fijarFecha(2026, 10, 20);
  jest.clearAllMocks();
  mProgreso.guardarProgreso.mockResolvedValue(undefined);
  mProgreso.crearProgresoInicial.mockResolvedValue(undefined);
  mDiario.guardarRegistroDiario.mockResolvedValue(undefined);
  Object.keys(mockAlmacenamiento).forEach((k) => delete mockAlmacenamiento[k]);
  estado().reiniciarJuego();
});

afterEach(() => jest.useRealTimers());

describe('PU-01 a PU-07: XP y niveles', () => {
  test('PU-01 opción óptima otorga 50 XP', () => {
    estado().completarMision('ce_01', 'ce_01_a');
    expect(estado().xpTotal).toBe(50);
  });
  test('PU-02 opción intermedia otorga 25 XP', () => {
    estado().completarMision('ce_01', 'ce_01_b');
    expect(estado().xpTotal).toBe(25);
  });
  test('PU-03 opción menos favorable otorga 10 XP', () => {
    estado().completarMision('ce_01', 'ce_01_c');
    expect(estado().xpTotal).toBe(10);
  });
  test('PU-04 el registro del diario otorga 20 XP', () => {
    estado().registrarDiario('😊', 'nota', ['alegria']);
    expect(estado().xpTotal).toBe(XP_DIARIO);
    expect(XP_DIARIO).toBe(20);
  });
  test('PU-05 calcularNivel: límites de cada nivel (99→1, 100→2, 400→5)', () => {
    const { calcularNivel } = estado();
    expect(calcularNivel(0)).toBe(1);
    expect(calcularNivel(99)).toBe(1);
    expect(calcularNivel(100)).toBe(2);
    expect(calcularNivel(399)).toBe(4);
    expect(calcularNivel(400)).toBe(5);
  });
  test('PU-06 el nivel nunca supera el máximo', () => {
    expect(estado().calcularNivel(10000)).toBe(NIVEL_MAXIMO);
  });
  test('PU-07 dos misiones óptimas (100 XP) suben al nivel 2 y actualizan el umbral', () => {
    estado().completarMision('ce_01', 'ce_01_a');
    estado().completarMision('ce_02', 'ce_02_a');
    expect(estado().xpTotal).toBe(XP_POR_NIVEL);
    expect(estado().nivel).toBe(2);
    expect(estado().xpParaSiguienteNivel).toBe(200);
  });
});

describe('PU-08 a PU-11: misiones', () => {
  test('PU-08 una misión ya completada no suma XP otra vez', () => {
    estado().completarMision('ce_01', 'ce_01_a');
    estado().completarMision('ce_01', 'ce_01_a');
    expect(estado().xpTotal).toBe(50);
    expect(estado().misionesCompletadas).toEqual(['ce_01']);
  });
  test('PU-09 se guarda la opción elegida (modo revisión)', () => {
    estado().completarMision('ce_01', 'ce_01_b');
    expect(estado().respuestasMisiones).toEqual({ ce_01: 'ce_01_b' });
  });
  test('PU-10 misión inexistente se ignora', () => {
    estado().completarMision('no_existe', 'x');
    expect(estado().xpTotal).toBe(0);
    expect(estado().misionesCompletadas).toHaveLength(0);
  });
  test('PU-11 opción inexistente se ignora', () => {
    estado().completarMision('ce_01', 'ce_01_z');
    expect(estado().xpTotal).toBe(0);
    expect(estado().misionesCompletadas).toHaveLength(0);
  });
});

describe('PU-12 a PU-14: coherencia del contenido', () => {
  test('PU-12 hay 10 misiones, 2 por nivel, y cada una tiene 3 opciones con 50/25/10 XP', () => {
    expect(misiones).toHaveLength(10);
    for (let n = 1; n <= 5; n++) expect(misiones.filter((m) => m.nivel === n)).toHaveLength(2);
    misiones.forEach((m) => {
      expect(m.opciones.map((o) => o.xpOtorgado).sort((a, b) => b - a)).toEqual([50, 25, 10]);
    });
  });
  test('PU-13 completando todas las misiones con la opción óptima se llega a 500 XP y nivel 5', () => {
    misiones.forEach((m) => {
      const optima = m.opciones.find((o) => o.xpOtorgado === 50)!;
      estado().completarMision(m.id, optima.id);
    });
    expect(estado().xpTotal).toBe(500);
    expect(estado().nivel).toBe(5);
  });
  test('PU-14 dos misiones óptimas de cada nivel bastan para alcanzar el nivel siguiente (sin diario)', () => {
    for (let n = 1; n <= 4; n++) {
      misiones
        .filter((m) => m.nivel === n)
        .forEach((m) => estado().completarMision(m.id, m.opciones.find((o) => o.xpOtorgado === 50)!.id));
      expect(estado().nivel).toBe(n + 1);
    }
  });
});

describe('PU-15 a PU-22: diario y racha', () => {
  test('PU-15 solo se permite un registro por día', () => {
    estado().registrarDiario('😊', 'a', []);
    estado().registrarDiario('😟', 'b', []);
    expect(estado().registrosDiarios).toHaveLength(1);
    expect(estado().xpTotal).toBe(20);
  });
  test('PU-16 el primer registro inicia la racha en 1', () => {
    estado().registrarDiario('😊', '', []);
    expect(estado().rachaActual).toBe(1);
    expect(estado().ultimoRegistro).toBe('2026-10-20');
  });
  test('PU-17 registrar en días consecutivos incrementa la racha', () => {
    estado().registrarDiario('😊', '', []);
    fijarFecha(2026, 10, 21);
    estado().registrarDiario('😊', '', []);
    expect(estado().rachaActual).toBe(2);
  });
  test('PU-18 saltarse un día reinicia la racha en 1 (no en 0)', () => {
    estado().registrarDiario('😊', '', []);
    fijarFecha(2026, 10, 21);
    estado().registrarDiario('😊', '', []);
    fijarFecha(2026, 10, 24);
    estado().registrarDiario('😊', '', []);
    expect(estado().rachaActual).toBe(1);
  });
  test('PU-19 la racha se mantiene al cambiar de mes (30 oct → 31 oct → 1 nov)', () => {
    fijarFecha(2026, 10, 30);
    estado().registrarDiario('😊', '', []);
    fijarFecha(2026, 10, 31);
    estado().registrarDiario('😊', '', []);
    fijarFecha(2026, 11, 1);
    estado().registrarDiario('😊', '', []);
    expect(estado().rachaActual).toBe(3);
  });
  test('PU-20 un registro a las 8 p. m. cuenta como del mismo día (corrección UTC)', () => {
    fijarFecha(2026, 10, 20, 20);
    expect(obtenerFechaLocal()).toBe('2026-10-20');
    estado().registrarDiario('😊', '', []);
    expect(estado().ultimoRegistro).toBe('2026-10-20');
  });
  test('PU-21 un registro a las 11:59 p. m. no se adelanta al día siguiente', () => {
    jest.setSystemTime(new Date(2026, 9, 20, 23, 59, 59));
    expect(obtenerFechaLocal()).toBe('2026-10-20');
  });
  test('PU-22 registrar de noche y a la mañana siguiente da racha 2', () => {
    fijarFecha(2026, 10, 20, 21);
    estado().registrarDiario('😊', '', []);
    fijarFecha(2026, 10, 21, 7);
    estado().registrarDiario('😊', '', []);
    expect(estado().rachaActual).toBe(2);
  });
});

describe('PU-23 a PU-27: insignias', () => {
  test('PU-23 hay 6 insignias: 5 por competencia y 1 de racha', () => {
    expect(insignias).toHaveLength(6);
    expect(insignias.filter((i) => i.competencia === 'general')).toHaveLength(1);
  });
  test('PU-24 una misión de una competencia no desbloquea su insignia', () => {
    estado().completarMision('ce_01', 'ce_01_a');
    expect(estado().insigniasObtenidas).not.toContain('explorador_interior');
  });
  test('PU-25 dos misiones de conciencia emocional desbloquean "Explorador interior"', () => {
    estado().completarMision('ce_01', 'ce_01_c');
    estado().completarMision('ce_02', 'ce_02_c');
    expect(estado().insigniasObtenidas).toContain('explorador_interior');
  });
  test('PU-26 cinco días seguidos de diario desbloquean "Constante"', () => {
    for (let d = 20; d <= 24; d++) {
      fijarFecha(2026, 10, d);
      estado().registrarDiario('😊', '', []);
    }
    expect(estado().rachaActual).toBe(5);
    expect(estado().insigniasObtenidas).toContain('constante');
  });
  test('PU-27 con 4 días de racha todavía no se otorga "Constante"', () => {
    for (let d = 20; d <= 23; d++) {
      fijarFecha(2026, 10, d);
      estado().registrarDiario('😊', '', []);
    }
    expect(estado().insigniasObtenidas).not.toContain('constante');
  });
});

describe('PU-28 a PU-30: persistencia local', () => {
  test('PU-28 el progreso se guarda en AsyncStorage con la clave emoquest-storage', async () => {
    estado().completarMision('ce_01', 'ce_01_a');
    await esperar();
    const guardado = JSON.parse(mockAlmacenamiento['emoquest-storage']);
    expect(guardado.version).toBe(1);
    expect(guardado.state.xpTotal).toBe(50);
    expect(guardado.state.misionesCompletadas).toEqual(['ce_01']);
  });
  test('PU-29 al reabrir la app (rehidratar) se recupera el progreso', async () => {
    estado().completarMision('ce_01', 'ce_01_a');
    estado().registrarDiario('😊', 'hola', ['alegria']);
    await esperar();
    const copia = mockAlmacenamiento['emoquest-storage'];

    useGameStore.setState({ xpTotal: 0, nivel: 1, misionesCompletadas: [], registrosDiarios: [], rachaActual: 0 });
    mockAlmacenamiento['emoquest-storage'] = copia;
    await useGameStore.persist.rehydrate();

    expect(estado().xpTotal).toBe(70);
    expect(estado().misionesCompletadas).toEqual(['ce_01']);
    expect(estado().registrosDiarios).toHaveLength(1);
    expect(estado().rachaActual).toBe(1);
  });
  test('PU-30 cerrar sesión (reiniciarJuego) borra el progreso y el uid', () => {
    estado().completarMision('ce_01', 'ce_01_a');
    useGameStore.setState({ uid: 'abc' });
    estado().reiniciarJuego();
    expect(estado().xpTotal).toBe(0);
    expect(estado().misionesCompletadas).toEqual([]);
    expect(estado().uid).toBeNull();
    expect(estado().nombreUsuario).toBe('Explorador');
  });
});

describe('PU-31 a PU-38: sincronización con la nube (Firebase simulado)', () => {
  const remoto = {
    nombreUsuario: 'Ana',
    xpTotal: 150,
    nivel: 2,
    xpParaSiguienteNivel: 200,
    rachaActual: 3,
    misionesCompletadas: ['ce_01', 'ce_02'],
    insigniasObtenidas: ['explorador_interior'],
    respuestasMisiones: { ce_01: 'ce_01_a', ce_02: 'ce_02_a' },
    ultimoRegistro: '2026-10-19',
  };

  test('PU-31 si existe progreso en la nube, la nube manda sobre lo local', async () => {
    estado().completarMision('ce_01', 'ce_01_c'); // progreso local distinto
    mProgreso.obtenerProgreso.mockResolvedValue(remoto);
    mDiario.obtenerRegistrosDiario.mockResolvedValue([]);
    await estado().vincularSesion('u1');
    expect(estado().xpTotal).toBe(150);
    expect(estado().nombreUsuario).toBe('Ana');
    expect(estado().uid).toBe('u1');
    expect(mProgreso.crearProgresoInicial).not.toHaveBeenCalled();
  });
  test('PU-32 los registros del diario se traen de la subcolección', async () => {
    mProgreso.obtenerProgreso.mockResolvedValue(remoto);
    mDiario.obtenerRegistrosDiario.mockResolvedValue([
      { fecha: '2026-10-19', emojiSeleccionado: '😊', nota: '', etiquetas: [], xpOtorgado: 20 },
    ]);
    await estado().vincularSesion('u1');
    expect(estado().registrosDiarios).toHaveLength(1);
  });
  test('PU-33 sin progreso en la nube, se sube lo local como punto de partida', async () => {
    estado().completarMision('ce_01', 'ce_01_a');
    estado().registrarDiario('😊', '', []);
    mProgreso.obtenerProgreso.mockResolvedValue(null);
    await estado().vincularSesion('u2');
    expect(mProgreso.crearProgresoInicial).toHaveBeenCalledTimes(1);
    expect(mProgreso.crearProgresoInicial.mock.calls[0][1].xpTotal).toBe(70);
    expect(mDiario.guardarRegistroDiario).toHaveBeenCalledTimes(1); // el único registro local se sube a la nube
  });
  test('PU-34 si la sincronización falla se informa el error y se apaga el indicador', async () => {
    mProgreso.obtenerProgreso.mockRejectedValue(new Error('offline'));
    await estado().vincularSesion('u1');
    expect(estado().errorSync).toMatch(/No se pudo sincronizar/);
    expect(estado().sincronizando).toBe(false);
  });
  test('PU-35 el indicador "sincronizando" se activa durante la operación y se apaga al terminar', async () => {
    let liberar!: (v: null) => void;
    mProgreso.obtenerProgreso.mockReturnValue(new Promise((r) => (liberar = r)));
    const p = estado().vincularSesion('u1');
    expect(estado().sincronizando).toBe(true);
    liberar(null);
    await p;
    expect(estado().sincronizando).toBe(false);
  });
  test('PU-36 con sesión iniciada, completar una misión guarda el progreso en la nube', () => {
    useGameStore.setState({ uid: 'u1' });
    estado().completarMision('ce_01', 'ce_01_a');
    expect(mProgreso.guardarProgreso).toHaveBeenCalledWith('u1', expect.objectContaining({ xpTotal: 50 }));
  });
  test('PU-37 sin sesión (sin uid) no se llama a Firebase', () => {
    estado().completarMision('ce_01', 'ce_01_a');
    estado().registrarDiario('😊', '', []);
    expect(mProgreso.guardarProgreso).not.toHaveBeenCalled();
    expect(mDiario.guardarRegistroDiario).not.toHaveBeenCalled();
  });
  test('PU-38 si falla el guardado en la nube, el progreso local se conserva y se avisa', async () => {
    useGameStore.setState({ uid: 'u1' });
    mProgreso.guardarProgreso.mockRejectedValue(new Error('offline'));
    estado().completarMision('ce_01', 'ce_01_a');
    await esperar();
    expect(estado().xpTotal).toBe(50);
    expect(estado().errorSync).toMatch(/Se guardó en el dispositivo/);
  });
});
