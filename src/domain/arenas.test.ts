import { describe, expect, it } from 'vitest'
import { ARENAS, arenaIndex, arenaTo, campsOf, weeklyLaurels } from './arenas'
import { CAMPS } from './journey'
import type { Facts } from './gamification'

const empty: Facts = {
  sessions: [],
  prs: [],
  exerciseSets: [],
  cardio: [],
  waterGoalDays: [],
  weightLogs: [],
  weekGoal: 3,
}
const session = (date: string) => ({
  id: date,
  date,
  sets: 15,
  volume: 5000,
  durationSeconds: 3600,
})

describe('arenas', () => {
  it('una cada 10 niveles, la última termina en 100', () => {
    expect(arenaIndex(1)).toBe(0)
    expect(arenaIndex(9)).toBe(0)
    expect(arenaIndex(10)).toBe(1)
    expect(arenaIndex(95)).toBe(9)
    expect(arenaTo(9)).toBe(100)
  })
  it('cada campamento queda en una sola arena', () => {
    const all = ARENAS.flatMap((_, i) => campsOf(i))
    expect(all).toHaveLength(CAMPS.length)
    expect(campsOf(9)).toEqual(['olympics', 'heracles', 'olympus'])
  })
})

describe('laureles', () => {
  it('premian días entrenados, meta, desafíos y récords', () => {
    const f: Facts = {
      ...empty,
      sessions: [session('2026-11-23'), session('2026-11-25'), session('2026-11-27')],
      prs: [{ date: '2026-11-25', exerciseId: 'bench' }],
    }
    const l = weeklyLaurels(f, '2026-11-23')
    // 3 días × 20 + meta 50 + récord 10 + al menos el desafío de entrenar (15)
    expect(l).toBeGreaterThanOrEqual(60 + 50 + 10 + 15)
    expect(weeklyLaurels(f, '2026-11-30')).toBe(0)
  })
})
