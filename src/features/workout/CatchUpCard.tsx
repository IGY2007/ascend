import { useNavigate } from 'react-router'
import { Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useTemplates } from '@/features/profile/hooks'
import { workoutService } from '@/services/workout'
import { perRoutine } from '@/domain/catch-up'
import { routineText } from '@/i18n/names'
import { t } from '@/i18n'
import { useCatchUp } from './use-catch-up'

const c = t.catchUp

/**
 * Si faltaste y con los días que quedan no llegás a tu meta, te propone un entreno combinado
 * con lo más importante de las rutinas que te faltan.
 */
export function CatchUpCard({ className }: { className?: string }) {
  const state = useCatchUp()
  const templates = useTemplates()
  const navigate = useNavigate()
  if (!state || !templates) return null
  const names = state.templateIds
    .map((id) => templates.find((x) => x.id === id))
    .filter((x) => !!x)
    .map((x) => routineText(x.name))

  const start = async () => {
    const id = await workoutService.startCombined(state.templateIds, perRoutine(state.combine))
    navigate(`/workout/${id}`)
  }

  return (
    <Card className={className}>
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-2">
          <Shuffle className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold">{c.title}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">
            {c.body(state.needed, state.available)}
          </p>
        </div>
      </div>
      <p className="mt-3 rounded-xl bg-card-2 px-3 py-2 text-sm">
        <span className="font-medium">{c.combo}</span> {names.join(' + ')}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-subtle">{c.how(perRoutine(state.combine))}</p>
      <Button block className="mt-3" onClick={() => void start()}>
        {c.start}
      </Button>
    </Card>
  )
}
