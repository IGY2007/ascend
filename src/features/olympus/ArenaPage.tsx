import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import {
  Apple,
  BookOpen,
  Brain,
  ChevronLeft,
  Crown,
  Dumbbell,
  Lock,
  Moon,
  type LucideIcon,
} from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { AvatarFigure } from '@/features/avatar/AvatarFigure'
import { CampSheet } from '@/features/journey/CampSheet'
import { useAvatar, useGameState } from '@/features/profile/hooks'
import { ARENAS, arenaIndex, arenaTo, type ArenaId } from '@/domain/arenas'
import { CAMPS, type CampId, type CampKind } from '@/domain/journey'
import { unlockAll } from '@/lib/preview'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'
import { ArenaScene } from './ArenaScene'

const o = t.olympus
const j = t.journey
const KIND_ICON: Record<CampKind, LucideIcon> = {
  history: BookOpen,
  training: Dumbbell,
  nutrition: Apple,
  recovery: Moon,
  mind: Brain,
  myth: Crown,
}
/** Zigzag suave del camino (en % del ancho). */
const xAt = (i: number) => 50 + 30 * Math.sin(i * 1.1)

/** Una arena: su escena y sus niveles. En los niveles con campamento, tocás y leés la lección. */
export function ArenaPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const game = useGameState()
  const avatar = useAvatar()
  const [camp, setCamp] = useState<CampId | null>(null)
  const index = ARENAS.findIndex((a) => a.id === id)
  if (index < 0) return <Navigate to="/olympus" replace />
  if (!game || !avatar) return <Skeleton className="h-[70dvh] rounded-[var(--radius-card)]" />

  const arena = ARENAS[index]!
  const level = unlockAll ? 100 : game.level.level
  if (index > arenaIndex(level)) return <Navigate to="/olympus" replace />
  const levels = Array.from({ length: arenaTo(index) - arena.from + 1 }, (_, k) => arena.from + k)

  return (
    <>
      <header className="mb-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label={t.common.back}
          className="-ml-2 grid size-11 place-items-center rounded-xl text-muted hover:text-fg"
        >
          <ChevronLeft className="size-6" />
        </button>
        <div className="min-w-0">
          <p className="text-sm text-muted">
            {o.arena(index + 1)} · {o.levels(arena.from, arenaTo(index))}
          </p>
          <h1 className="truncate text-[1.6rem] leading-tight font-bold tracking-tight">
            {o.arenas[arena.id as ArenaId]}
          </h1>
        </div>
      </header>
      <div className="h-44 overflow-hidden rounded-[var(--radius-card)] border border-border">
        <ArenaScene id={arena.id} />
      </div>

      <ol className="relative mt-6 pb-4" aria-label={o.levelsTitle}>
        {levels.map((lv, k) => {
          const campHere = CAMPS.find((c) => c.level === lv)
          const reached = level >= lv
          const current = !unlockAll && game.level.level === lv
          const Icon = campHere ? KIND_ICON[campHere.kind] : null
          const node = (
            <span
              className={cn(
                'relative grid shrink-0 place-items-center rounded-full border-b-4 font-bold',
                campHere ? 'size-16' : 'size-12 text-sm',
                reached
                  ? 'border-[color-mix(in_oklab,var(--color-gold)_70%,black)] bg-gold text-gold-fg'
                  : 'border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-card))] bg-[color-mix(in_oklab,var(--color-accent)_14%,var(--color-card))] text-accent-2',
                current && 'ring-4 ring-gold/35',
              )}
            >
              {Icon ? <Icon className="size-7" /> : <span className="num">{lv}</span>}
              {!reached && campHere && (
                <Lock className="absolute -right-1 -bottom-1 size-5 rounded-full border border-accent/30 bg-card p-0.5 text-accent-2" />
              )}
              {current && (
                <span className="absolute -top-11 block size-10 overflow-hidden rounded-full border-2 border-gold bg-card-2">
                  <AvatarFigure avatar={avatar} variant="head" className="size-full" />
                </span>
              )}
            </span>
          )
          return (
            <li
              key={lv}
              className="relative flex h-24 items-center"
              style={{ paddingLeft: `calc(${xAt(k)}% - ${campHere ? 32 : 24}px)` }}
            >
              {campHere ? (
                <button
                  type="button"
                  onClick={() => setCamp(campHere.id)}
                  className="flex items-center gap-3 text-left active:scale-[0.98]"
                  aria-label={`${j.camps[campHere.id]?.name} · ${t.game.levelShort(lv)}`}
                >
                  {node}
                  <span className="max-w-36 text-sm leading-tight">
                    <span className="block font-semibold">{j.camps[campHere.id]?.name}</span>
                    <span className="block text-xs text-muted">{t.game.levelShort(lv)}</span>
                  </span>
                </button>
              ) : (
                node
              )}
            </li>
          )
        })}
      </ol>
      <CampSheet campId={camp} level={level} onClose={() => setCamp(null)} />
    </>
  )
}
