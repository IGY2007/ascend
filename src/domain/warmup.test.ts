import { describe, expect, it } from 'vitest'
import { warmupFor } from './warmup'

describe('calentamiento sugerido', () => {
  it('según los músculos de la rutina', () => {
    expect(warmupFor(['chest', 'triceps', 'abs'])).toBe('upper')
    expect(warmupFor(['quads', 'calves'])).toBe('lower')
    expect(warmupFor(['back', 'hamstrings'])).toBe('full')
    expect(warmupFor([null, undefined])).toBe('full')
  })
})
