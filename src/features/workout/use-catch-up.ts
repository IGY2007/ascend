import { useLiveQuery } from 'dexie-react-hooks'
import { useHistory, useLocalProfile } from '@/features/profile/hooks'
import { workoutService } from '@/services/workout'
import { catchUp, type CatchUp } from '@/domain/catch-up'
import { startOfWeek, toDateKey } from '@/domain/dates'

/** Estado de "recuperar la semana" y las rutinas que conviene juntar hoy. */
export function useCatchUp(): (CatchUp & { templateIds: string[] }) | null {
  const history = useHistory()
  const profile = useLocalProfile()
  const now = new Date()
  const today = toDateKey(now)
  const weekStart = toDateKey(startOfWeek(now))
  const days = new Set(
    (history ?? []).map((s) => toDateKey(new Date(s.startedAt))).filter((d) => d >= weekStart),
  )
  const dow = (now.getDay() + 6) % 7
  const state =
    history && profile?.daysPerWeek
      ? catchUp(profile.daysPerWeek, days.size, dow, days.has(today))
      : null
  const combine = state?.combine ?? 0
  const templateIds = useLiveQuery(
    async () => (combine > 0 ? workoutService.upcomingTemplateIds(combine) : []),
    [combine],
  )
  if (!state || state.combine === 0 || !templateIds || templateIds.length < 2) return null
  return { ...state, templateIds }
}
