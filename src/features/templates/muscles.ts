import type { TemplateWithExercises } from '@/services/local-data'
import type { MuscleGroup } from '@/types/models'

/** Los grupos musculares principales de la rutina, en orden de aparición. */
export function musclesOf(tpl: TemplateWithExercises, max = 3): MuscleGroup[] {
  const out: MuscleGroup[] = []
  for (const it of tpl.items) {
    const m = it.exercise?.primaryMuscle
    if (m && m !== 'other' && !out.includes(m)) out.push(m)
  }
  return out.slice(0, max)
}
