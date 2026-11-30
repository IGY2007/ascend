import { CAMPS, type CampId } from './journey'
import { weeklyChallenges, type Facts } from './gamification'
import { addDays, fromDateKey, toDateKey } from './dates'

/**
 * Las 10 arenas del camino al Olimpo, una cada 10 niveles (al estilo de los juegos de arenas).
 * Se suben con XP y nunca se pierden. Adentro de cada una quedan sus campamentos (las lecciones).
 * Los nombres viven en i18n (olympus.arenas).
 */
export const ARENAS = [
  { id: 'base', from: 1 },
  { id: 'athens', from: 10 },
  { id: 'olympia', from: 20 },
  { id: 'hypnos', from: 30 },
  { id: 'sparta', from: 40 },
  { id: 'forge', from: 50 },
  { id: 'crete', from: 60 },
  { id: 'poseidon', from: 70 },
  { id: 'amazons', from: 80 },
  { id: 'olympus', from: 90 },
] as const

export type Arena = (typeof ARENAS)[number]
export type ArenaId = Arena['id']

/** Índice de la arena (0–9) de un nivel. */
export function arenaIndex(level: number): number {
  let i = 0
  for (let k = 0; k < ARENAS.length; k++) if (level >= ARENAS[k]!.from) i = k
  return i
}

/** Último nivel de la arena (la del Olimpo termina en 100). */
export const arenaTo = (i: number) => (ARENAS[i + 1]?.from ?? 101) - 1

/** Campamentos que quedan dentro de cada arena. */
export function campsOf(i: number): CampId[] {
  return CAMPS.filter((c) => c.level >= ARENAS[i]!.from && c.level <= arenaTo(i)).map((c) => c.id)
}

// ---------------------------------------------------------------- ligas

/** Ligas semanales por constancia (necesitan cuentas: por ahora, vista previa). */
export const LEAGUES = ['hoplite', 'spartan', 'champion', 'hero', 'demigod', 'olympian'] as const
export type League = (typeof LEAGUES)[number]

/** Laureles que da cada cosa en la semana. */
export const LAURELS = { workout: 20, weekGoal: 50, challenge: 15, record: 10 } as const

/**
 * Laureles de una semana (lunes `weekStart`): +20 por día entrenado, +50 si cumpliste tu meta,
 * +15 por desafío completado y +10 por récord. Premia la constancia, no cuánto levantás.
 */
export function weeklyLaurels(f: Facts, weekStart: string): number {
  const end = toDateKey(addDays(fromDateKey(weekStart), 6))
  const inWeek = (d: string) => d >= weekStart && d <= end
  const days = new Set(f.sessions.filter((s) => inWeek(s.date)).map((s) => s.date)).size
  const goal = f.weekGoal > 0 && days >= f.weekGoal ? LAURELS.weekGoal : 0
  const challenges = weeklyChallenges(f, weekStart).filter((c) => c.done).length
  const records = f.prs.filter((p) => inWeek(p.date)).length
  return days * LAURELS.workout + goal + challenges * LAURELS.challenge + records * LAURELS.record
}
