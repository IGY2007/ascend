import { Fragment, useState } from 'react'
import { Link } from 'react-router'
import {
  Apple,
  BookOpen,
  Brain,
  Check,
  Crown,
  Dumbbell,
  Gift,
  HelpCircle,
  Lock,
  Moon,
  Shirt,
  type LucideIcon,
} from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { AvatarFigure } from '@/features/avatar/AvatarFigure'
import { unlockLabel } from '@/features/avatar/unlock-label'
import { CampSheet } from '@/features/journey/CampSheet'
import { useAvatar, useGameState } from '@/features/profile/hooks'
import { ARENAS, arenaIndex, arenaTo } from '@/domain/arenas'
import { unlocksAtLevel } from '@/domain/avatar'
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

interface Reward {
  key: string
  icon: LucideIcon
  label: string
  color?: string
  camp?: CampId
}

/** Lo que te da cada nivel: la lección de su campamento y la ropa que se desbloquea. */
function rewardsAt(level: number): Reward[] {
  const out: Reward[] = []
  for (const c of CAMPS.filter((x) => x.level === level))
    out.push({ key: c.id, icon: KIND_ICON[c.kind], label: j.camps[c.id]?.name ?? c.id, camp: c.id })
  for (const u of unlocksAtLevel(level)) {
    const { label, color } = unlockLabel(u.field, u.value)
    out.push({ key: `${u.field}:${u.value}`, icon: Shirt, label, color })
  }
  return out
}

/**
 * El camino al Olimpo, al estilo de los juegos de arenas: cada arena es una isla con su escena y,
 * entre una y otra, las recompensas de cada nivel. Arriba está el Olimpo; vos arrancás abajo y vas
 * subiendo. La próxima arena se adivina entre nubes y las siguientes quedan ocultas.
 */
export function ArenaList() {
  const game = useGameState()
  const avatar = useAvatar()
  const [camp, setCamp] = useState<CampId | null>(null)
  if (!game || !avatar) return <Skeleton className="h-96 rounded-[var(--radius-card)]" />
  const level = unlockAll ? 100 : game.level.level
  const current = arenaIndex(level)

  return (
    <div className="relative">
      {[...ARENAS].reverse().map((arena) => {
        const i = ARENAS.indexOf(arena)
        const open = i <= current
        const next = i === current + 1
        const hidden = !open && !next
        const levels = Array.from({ length: arenaTo(i) - arena.from + 1 }, (_, k) => arenaTo(i) - k)
        const rows = levels
          .map((lv) => ({ lv, rewards: rewardsAt(lv) }))
          .filter((r) => r.rewards.length > 0 || (!unlockAll && r.lv === game.level.level))
        const island = (
          <div
            className={cn(
              'relative mx-auto w-[92%] rounded-[30px] p-2 pb-5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)]',
              i === current && !unlockAll && 'ring-4 ring-gold/60',
            )}
            style={{
              background:
                'linear-gradient(to bottom, color-mix(in oklab, var(--color-glow) 45%, #2a2238), color-mix(in oklab, var(--color-glow) 25%, #120e1c))',
            }}
          >
            <div className="h-40 overflow-hidden rounded-[22px] border-2 border-black/20">
              <ArenaScene id={arena.id} fog={open ? 0 : next ? 0.55 : 0.92} />
            </div>
            <span className="absolute -bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border-2 border-gold bg-[#1b1530] px-4 py-1 num text-sm font-extrabold text-white shadow-lg">
              {!open && <Lock className="size-3.5" />}
              {o.levelShort(arena.from)}
            </span>
          </div>
        )
        return (
          <section key={arena.id} className="pb-8">
            {/* Recompensas de la arena (de la más alta a la más baja) */}
            {hidden ? (
              <p className="mx-auto mb-6 flex w-[80%] items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-3 text-sm text-muted">
                <HelpCircle className="size-4" />
                {o.mysteryRewards(rows.length)}
              </p>
            ) : (
              <ol className="mb-6 space-y-2">
                {rows.map(({ lv, rewards }) => {
                  const reached = level >= lv
                  const here = !unlockAll && game.level.level === lv
                  return (
                    <li key={lv} className="flex items-stretch gap-2">
                      <span
                        className={cn(
                          'w-11 shrink-0 self-center text-right num text-sm font-bold',
                          reached ? 'text-success' : 'text-subtle',
                        )}
                      >
                        {o.levelShort(lv)}
                      </span>
                      <div
                        className={cn(
                          'relative min-h-20 flex-1 overflow-hidden rounded-2xl border',
                          reached ? 'border-success/30' : 'border-border',
                        )}
                        style={{
                          background: reached
                            ? 'linear-gradient(135deg, color-mix(in oklab, #4d9a5c 38%, var(--color-card)), color-mix(in oklab, #2f6f3e 30%, var(--color-card)))'
                            : 'color-mix(in oklab, var(--color-card-2) 70%, var(--color-card))',
                        }}
                      >
                        {/* El sendero */}
                        <span
                          aria-hidden
                          className="absolute inset-y-0 left-[22%] w-7 opacity-60"
                          style={{
                            background:
                              'linear-gradient(to right, transparent, color-mix(in oklab, #d9b98c 70%, transparent), transparent)',
                          }}
                        />
                        <div className="relative flex h-full flex-wrap items-center justify-end gap-2 p-2.5 pl-[34%]">
                          {here && (
                            <span className="absolute top-1/2 left-[22%] block size-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-gold bg-card-2 shadow-[0_0_16px_rgb(250_204_21/0.6)]">
                              <AvatarFigure avatar={avatar} variant="head" className="size-full" />
                            </span>
                          )}
                          {rewards.map((r) => {
                            const Icon = r.icon
                            const card = (
                              <span
                                className={cn(
                                  'flex max-w-full items-center gap-2 rounded-xl border bg-card/95 py-1.5 pr-2.5 pl-1.5 text-left text-xs font-semibold shadow-sm',
                                  reached ? 'border-gold/50' : 'border-border text-muted',
                                )}
                              >
                                <span
                                  className={cn(
                                    'relative grid size-8 shrink-0 place-items-center rounded-lg',
                                    reached ? 'bg-gold text-gold-fg' : 'bg-card-2 text-subtle',
                                  )}
                                  style={
                                    r.color && reached ? { backgroundColor: r.color } : undefined
                                  }
                                >
                                  <Icon className="size-4" />
                                  {!reached && (
                                    <Lock className="absolute -right-1 -bottom-1 size-3.5 rounded-full bg-card p-0.5" />
                                  )}
                                </span>
                                <span className="min-w-0 leading-tight">{r.label}</span>
                                {reached && <Check className="size-3.5 shrink-0 text-success" />}
                              </span>
                            )
                            return r.camp ? (
                              <button
                                key={r.key}
                                type="button"
                                onClick={() => setCamp(r.camp!)}
                                className="max-w-full active:scale-[0.97]"
                              >
                                {card}
                              </button>
                            ) : (
                              <Fragment key={r.key}>{card}</Fragment>
                            )
                          })}
                          {here && rewards.length === 0 && (
                            <span className="text-xs font-semibold text-success">{o.here}</span>
                          )}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ol>
            )}

            {/* La isla de la arena */}
            {open ? (
              <Link
                to={`/olympus/arena/${arena.id}`}
                className="block transition-transform active:scale-[0.99]"
              >
                {island}
              </Link>
            ) : (
              island
            )}
            <div className="mt-6 text-center">
              <p className="text-xs font-semibold text-muted">{o.arena(i + 1)}</p>
              <p className="text-lg leading-tight font-extrabold">
                {hidden ? o.hidden : o.arenas[arena.id]}
              </p>
              {!hidden && (
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                  <Gift className="size-3.5 text-success" />
                  {o.rewards[arena.id]}
                  {arena.id !== 'base' && (
                    <span className="rounded-full bg-card-2 px-1.5 py-0.5 text-[0.6rem] font-semibold text-subtle">
                      {o.soon}
                    </span>
                  )}
                </p>
              )}
            </div>
          </section>
        )
      })}
      <CampSheet campId={camp} level={level} onClose={() => setCamp(null)} />
    </div>
  )
}
