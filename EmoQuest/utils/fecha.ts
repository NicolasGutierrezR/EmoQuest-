// Utilidades de fecha.
//
// IMPORTANTE: nunca usar `new Date().toISOString().split('T')[0]` para obtener
// el "día de hoy". `toISOString()` convierte la fecha a UTC, y en zonas horarias
// negativas (ej. Colombia, UTC-5) eso hace que después de cierta hora de la
// tarde/noche el sistema crea que ya es el día siguiente. Esto rompe la racha
// del diario y la validación de "ya registré hoy".
export const obtenerFechaLocal = (fecha: Date = new Date()): string => {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
};
