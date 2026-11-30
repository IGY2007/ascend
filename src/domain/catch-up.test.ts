import { describe, expect, it } from 'vitest'
import { catchUp } from './catch-up'

describe('recuperar la semana', () => {
  it('no propone nada si todavía llegás', () => {
    expect(catchUp(4, 1, 2, false).combine).toBe(0) // miércoles: faltan 3, quedan 5 días
  })
  it('meta 4, fuiste 3 y es domingo sin entrenar: alcanza con hoy', () => {
    expect(catchUp(4, 3, 6, false)).toEqual({ needed: 1, available: 1, combine: 0 })
  })
  it('meta 4, fuiste 2 y es domingo: juntá 2 rutinas hoy', () => {
    expect(catchUp(4, 2, 6, false).combine).toBe(2)
  })
  it('si ya entrenaste hoy, hoy no cuenta como día libre', () => {
    expect(catchUp(4, 2, 5, true)).toEqual({ needed: 2, available: 1, combine: 2 })
  })
  it('con la semana terminada no hay nada que proponer', () => {
    expect(catchUp(4, 1, 6, true).combine).toBe(0)
  })
})
