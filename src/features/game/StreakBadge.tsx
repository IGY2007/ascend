import { Flame, Shield } from 'lucide-react'
import type { StreakInfo } from '@/domain/gamification'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'

const st = t.streak

/**
 * La racha diaria: siempre un fueguito (encendido si entrenaste hoy, más suave si es día de
 * descanso). Los escuditos son los protectores guardados.
 */
export function StreakBadge({ streak, className }: { streak: StreakInfo; className?: string }) {
  const on = streak.current > 0
  const resting = on && !streak.trainedToday
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold',
        !on && 'bg-gradient-to-r from-red-500/10 to-orange-400/5 text-muted ring-1 ring-red-500/10',
        on && 'bg-gradient-to-r from-red-500/18 to-orange-400/10 text-fg ring-1 ring-red-500/20',
        className,
      )}
      aria-label={`${st.title}: ${st.days(streak.current)}${resting ? ` · ${st.rest}` : ''}`}
    >
      <Flame className={cn('size-3.5 text-red-500', on && !resting && 'fill-current')} />
      <span className="num">{st.short(streak.current)}</span>
      {streak.freezes > 0 && (
        <span
          className="ml-0.5 flex items-center gap-0.5 text-accent-2"
          aria-label={st.freezes(streak.freezes)}
        >
          <Shield className="size-3 fill-current" />
          {streak.freezes}
        </span>
      )}
    </span>
  )
}
