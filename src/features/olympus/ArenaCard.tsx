import { Gift, Landmark } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { useGameState } from '@/features/profile/hooks'
import { ARENAS, arenaIndex, arenaTo } from '@/domain/arenas'
import { unlockAll } from '@/lib/preview'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'

const o = t.olympus

/** Tu arena actual, cuánto falta para la próxima y qué ganás al llegar. */
export function ArenaCard() {
  const game = useGameState()
  if (!game) return <Skeleton className="h-40 rounded-[var(--radius-card)]" />
  const level = game.level.level
  const i = arenaIndex(level)
  const arena = ARENAS[i]!
  const next = ARENAS[i + 1]
  const span = arenaTo(i) - arena.from + 1
  const pct = Math.min(1, (level - arena.from + game.level.into / game.level.needed) / span)

  return (
    <div
      className="relative overflow-hidden rounded-[var(--radius-card)] border border-gold/40 p-4"
      style={{
        background:
          'radial-gradient(90% 90% at 100% 0%, color-mix(in oklab, var(--color-gold) 22%, transparent), transparent 60%), radial-gradient(80% 90% at 0% 100%, color-mix(in oklab, var(--color-glow) 30%, transparent), transparent 65%), var(--color-card)',
      }}
    >
      <div className="flex items-start gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold text-gold-fg shadow-[0_6px_20px_-6px_rgb(250_204_21/0.7)]">
          <Landmark className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-muted">
            {o.arenaOf(i + 1, ARENAS.length)} · {o.levels(arena.from, arenaTo(i))}
          </p>
          <p className="text-xl leading-tight font-bold">{o.arenas[arena.id]}</p>
        </div>
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-card-2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-gold"
          style={{ width: `${pct * 100}%` }}
        />
      </div>
      <p className="mt-1.5 text-sm text-muted">
        {next ? o.toNext(next.from - level, o.arenas[next.id]) : o.summit}
      </p>
      {next && (
        <p className="mt-3 flex items-center gap-2 rounded-xl bg-bg-2/70 px-3 py-2 text-sm">
          <Gift className="size-4 shrink-0 text-success" />
          <span className="min-w-0 flex-1">
            <span className="text-muted">{o.nextReward}: </span>
            <span className="font-medium">{o.rewards[next.id]}</span>
          </span>
          <span className="shrink-0 rounded-full bg-card-2 px-2 py-0.5 text-[0.65rem] font-semibold text-subtle">
            {o.soon}
          </span>
        </p>
      )}
      {/* Las 10 arenas de un vistazo */}
      <ol className="mt-4 grid grid-cols-10 gap-1" aria-hidden>
        {ARENAS.map((a, k) => (
          <li
            key={a.id}
            className={cn(
              'h-1.5 rounded-full',
              k < i || unlockAll ? 'bg-gold' : k === i ? 'bg-accent' : 'bg-card-2',
            )}
          />
        ))}
      </ol>
    </div>
  )
}
