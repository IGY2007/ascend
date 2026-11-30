import type { MuscleGroup } from '@/types/models'

export type WarmupKind = 'full' | 'upper' | 'lower'

const UPPER: MuscleGroup[] = ['chest', 'back', 'shoulders', 'biceps', 'triceps', 'forearms']
const LOWER: MuscleGroup[] = ['quads', 'hamstrings', 'glutes', 'calves']

/** Qué calentamiento conviene según los músculos de la rutina de hoy. */
export function warmupFor(muscles: (MuscleGroup | null | undefined)[]): WarmupKind {
  const up = muscles.some((m) => m && UPPER.includes(m))
  const low = muscles.some((m) => m && LOWER.includes(m))
  if (up && !low) return 'upper'
  if (low && !up) return 'lower'
  return 'full'
}
