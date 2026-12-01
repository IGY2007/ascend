import { Link } from 'react-router'
import { Check, ChevronRight, Lock, MapPin } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { useGameState } from '@/features/profile/hooks'
import { ARENAS, arenaIndex, arenaTo } from '@/domain/arenas'
import { unlockAll } from '@/lib/preview'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'
import { ArenaScene } from './ArenaScene'

const o = t.olympus

/**
 * Las 10 arenas como escenas. Las que ya abriste se ven y se tocan; la próxima se adivina entre
 * nubes, y las que siguen quedan tapadas hasta que te acerques.
 */
export function ArenaList() {
  const game = useGameState()
  if (!game) return <Skeleton className="h-96 rounded-[var(--radius-card)]" />
  const level = unlockAll ? 100 : game.level.level
  const current = arenaIndex(level)

  return (
    <ol className="space-y-3">
      {ARENAS.map((arena, i) => {
        const open = i <= current
        const next = i === current + 1
        const fog = open ? 0 : next ? 0.55 : 0.92
        const body = (
          <div
            className={cn(
              'relative h-36 overflow-hidden rounded-[var(--radius-card)] border',
              i === current
                ? 'border-gold shadow-[0_8px_28px_-10px_rgb(250_204_21/0.6)]'
                : 'border-border',
            )}
          >
            <ArenaScene id={arena.id} fog={fog} className="absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-4 pt-10 pb-3 text-white">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white/80">
                  {o.arena(i + 1)} · {o.levels(arena.from, arenaTo(i))}
                </p>
                <p className="truncate text-lg leading-tight font-bold">
                  {open || next ? o.arenas[arena.id] : o.hidden}
                </p>
              </div>
              <span
                className={cn(
                  'flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
                  i < current && 'bg-gold text-gold-fg',
                  i === current && 'bg-white text-black',
                  !open && 'bg-black/45 text-white',
                )}
              >
                {i < current ? (
                  <>
                    <Check className="size-3.5" strokeWidth={3} />
                    {o.done}
                  </>
                ) : i === current ? (
                  <>
                    <MapPin className="size-3.5" />
                    {o.here}
                  </>
                ) : (
                  <>
                    <Lock className="size-3.5" />
                    {o.unlocksAt(arena.from)}
                  </>
                )}
              </span>
            </div>
            {open && (
              <ChevronRight className="absolute top-3 right-3 size-5 rounded-full bg-black/35 p-0.5 text-white" />
            )}
          </div>
        )
        return (
          <li key={arena.id}>
            {open ? (
              <Link
                to={`/olympus/arena/${arena.id}`}
                className="block transition-transform active:scale-[0.99]"
              >
                {body}
              </Link>
            ) : (
              body
            )}
          </li>
        )
      })}
    </ol>
  )
}
