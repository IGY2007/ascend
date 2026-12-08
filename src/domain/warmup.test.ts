import { describe, expect, it } from 'vitest'
import {
  totalSeconds,
  WARMUP_KINDS,
  WARMUP_MINUTES,
  WARMUP_GEAR,
  WARMUPS,
  warmupFor,
  warmupProgress,
  warmupWith,
} from './warmup'

describe('calentamiento', () => {
  it('sugiere según los músculos de la rutina', () => {
    expect(warmupFor(['chest', 'triceps', 'abs'])).toBe('upper')
    expect(warmupFor(['quads', 'calves'])).toBe('lower')
    expect(warmupFor(['back', 'hamstrings'])).toBe('full')
    expect(warmupFor([null, undefined])).toBe('full')
  })

  it('cada calentamiento dura exactamente los minutos elegidos', () => {
    for (const k of WARMUP_KINDS)
      for (const m of WARMUP_MINUTES) expect(totalSeconds(WARMUPS[k][m])).toBe(m * 60)
  })

  it('se adapta al material sin cambiar la duración', () => {
    for (const k of WARMUP_KINDS)
      for (const m of WARMUP_MINUTES)
        for (const g of WARMUP_GEAR) {
          const steps = warmupWith(WARMUPS[k][m], g)
          expect(totalSeconds(steps)).toBe(m * 60)
          if (g === 'none') {
            const moves = steps.map((s) => s.move)
            expect(moves).not.toContain('pullApart')
            expect(moves).not.toContain('cardio')
            expect(moves).not.toContain('deadHang')
          }
        }
    expect(warmupWith(WARMUPS.upper[5], 'machines').map((s) => s.move)).toContain('facePull')
  })

  it('sabe en qué paso vas', () => {
    const steps = WARMUPS.full[5]
    expect(warmupProgress(steps, 0)).toEqual({ index: 0, left: 60, done: false })
    expect(warmupProgress(steps, 75)).toEqual({ index: 1, left: 15, done: false })
    expect(warmupProgress(steps, 300).done).toBe(true)
  })
})
