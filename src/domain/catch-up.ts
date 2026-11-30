/**
 * Recuperar la semana: si faltaste un día y con los días que quedan no llegás a tu meta,
 * proponemos juntar rutinas en un entreno combinado (lo más importante de cada una).
 */
export interface CatchUp {
  /** Entrenos que faltan para la meta. */
  needed: number
  /** Días que quedan en la semana para entrenar (incluye hoy si todavía no entrenaste). */
  available: number
  /** Cuántas rutinas conviene juntar hoy (0 = no hace falta). */
  combine: number
}

/**
 * @param dow día de la semana empezando en lunes: 0 = lunes … 6 = domingo
 */
export function catchUp(
  goal: number,
  doneDays: number,
  dow: number,
  trainedToday: boolean,
): CatchUp {
  const needed = Math.max(0, goal - doneDays)
  const available = trainedToday ? 6 - dow : 7 - dow
  const combine = available > 0 && needed > available ? Math.min(3, needed - available + 1) : 0
  return { needed, available, combine }
}

/** Ejercicios a tomar de cada rutina en el combinado (para no pasar de ~75 min). */
export const perRoutine = (combine: number) => (combine >= 3 ? 2 : 3)
