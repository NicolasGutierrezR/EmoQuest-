// Dobles de prueba compartidos: AsyncStorage en memoria y servicios de Firebase simulados.
// Se importa al inicio de cada archivo de pruebas.

export const mockAlmacenamiento: Record<string, string> = {};

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async (k: string) => mockAlmacenamiento[k] ?? null),
    setItem: jest.fn(async (k: string, v: string) => {
      mockAlmacenamiento[k] = v;
    }),
    removeItem: jest.fn(async (k: string) => {
      delete mockAlmacenamiento[k];
    }),
  },
}));

jest.mock('../services/progresoService', () => ({
  obtenerProgreso: jest.fn(),
  crearProgresoInicial: jest.fn(),
  guardarProgreso: jest.fn(),
}));

jest.mock('../services/diarioService', () => ({
  obtenerRegistrosDiario: jest.fn(),
  guardarRegistroDiario: jest.fn(),
}));
