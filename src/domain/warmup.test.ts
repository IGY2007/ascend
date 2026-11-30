import { describe, expect, it } from 'vitest'
import {
  totalSeconds,
  WARMUP_KINDS,
  WARMUP_MINUTES,
  WARMUPS,
  warmupFor,
  warmupProgress,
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

  it('sabe en qué paso vas', () => {
    const steps = WARMUPS.full[5]
    expect(warmupProgress(steps, 0)).toEqual({ index: 0, left: 60, done: false })
    expect(warmupProgress(steps, 75)).toEqual({ index: 1, left: 15, done: false })
    expect(warmupProgress(steps, 300).done).toBe(true)
  })
})
