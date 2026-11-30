import { Shield, TrendingDown, TrendingUp } from 'lucide-react'
import { LaurelIcon } from '@/components/ui/laurel-icon'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useGameState } from '@/features/profile/hooks'
import { LAURELS, LEAGUES, weeklyLaurels } from '@/domain/arenas'
import { startOfWeek, toDateKey } from '@/domain/dates'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'

const o = t.olympus

/**
 * Vista previa de la liga semanal: tus laureles son reales; el resto son DATOS DE EJEMPLO
 * (claramente marcados) hasta que haya cuentas.
 */
const DEMO = [
  ['Valen', 255],
  ['Nacho', 230],
  ['Sofi', 205],
  ['Lu', 180],
  ['Tomi', 160],
  ['Agus', 140],
  ['Cami', 115],
  ['Fede', 95],
  ['Mica', 70],
  ['Juampi', 45],
  ['Rochi', 20],
] as const

const ZONE = 3 // en la vista previa: 3 suben y 3 bajan

export function LeaguePreview() {
  const game = useGameState()
  if (!game) return <Skeleton className="h-96 rounded-[var(--radius-card)]" />
  const now = new Date()
  const mine = weeklyLaurels(game.facts, toDateKey(startOfWeek(now)))
  const daysLeft = 6 - ((now.getDay() + 6) % 7)
  const rows = [
    ...DEMO.map(([name, laurels]) => ({ name, laurels, me: false })),
    { name: o.you, laurels: mine, me: true },
  ].sort((a, b) => b.laurels - a.laurels || Number(b.me) - Number(a.me))
  const league = LEAGUES[0]

  return (
    <>
      <div
        className="relative overflow-hidden rounded-[var(--radius-card)] border border-accent/30 p-4"
        style={{
          background:
            'radial-gradient(90% 90% at 100% 0%, color-mix(in oklab, var(--color-glow) 32%, transparent), transparent 60%), var(--color-card)',
        }}
      >
        <span className="inline-block rounded-full bg-warning/15 px-2 py-0.5 text-[0.65rem] font-semibold text-warning">
          {o.preview}
        </span>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-accent-fg">
            <Shield className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xl leading-tight font-bold">{o.leagueTitle(o.leagues[league])}</p>
            <p className="text-sm text-muted">
              {daysLeft === 0 ? o.endsToday : o.endsIn(daysLeft)}
            </p>
          </div>
        </div>
        {/* Escalera de ligas */}
        <ol className="mt-4 grid grid-cols-6 gap-1 text-center text-[0.62rem] font-semibold">
          {LEAGUES.map((l, i) => (
            <li
              key={l}
              className={cn(
                'rounded-lg px-0.5 py-1.5',
                i === 0 ? 'bg-accent text-accent-fg' : 'bg-card-2 text-subtle',
              )}
            >
              {o.leagues[l]}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs leading-relaxed text-muted">{o.leagueBody}</p>
      </div>

      <Card className="mt-4 p-0">
        <div className="flex items-baseline justify-between px-4 pt-4">
          <p className="font-semibold">{o.yourLaurels}</p>
          <p className="flex items-center gap-1.5 num text-2xl font-bold text-success">
            <LaurelIcon className="size-6" />
            {mine}
          </p>
        </div>
        <ol className="mt-3 divide-y divide-border">
          {rows.map((r, i) => {
            const up = i < ZONE
            const down = i >= rows.length - ZONE
            return (
              <li key={r.name}>
                {i === ZONE && (
                  <p className="flex items-center gap-1.5 bg-gold/8 px-4 py-1 text-[0.7rem] font-semibold text-success">
                    <TrendingUp className="size-3.5" />
                    {o.promote}
                  </p>
                )}
                {i === rows.length - ZONE && (
                  <p className="flex items-center gap-1.5 bg-danger/8 px-4 py-1 text-[0.7rem] font-semibold text-danger">
                    <TrendingDown className="size-3.5" />
                    {o.demote}
                  </p>
                )}
                <div className={cn('flex items-center gap-3 px-4 py-2.5', r.me && 'bg-accent/10')}>
                  <span
                    className={cn(
                      'w-5 text-center num text-sm font-bold',
                      up ? 'text-success' : down ? 'text-danger' : 'text-subtle',
                    )}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold',
                      r.me ? 'bg-accent text-accent-fg' : 'bg-card-2 text-muted',
                    )}
                  >
                    {r.name.slice(0, 1)}
                  </span>
                  <span
                    className={cn('min-w-0 flex-1 truncate font-medium', r.me && 'text-accent-2')}
                  >
                    {r.name}
                  </span>
                  <span className="flex items-center gap-1 num text-sm font-semibold">
                    <LaurelIcon className="size-4 text-success" />
                    {o.laurels(r.laurels)}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </Card>

      <Card className="mt-4">
        <p className="font-semibold">{o.how}</p>
        <ul className="mt-2 space-y-1.5 text-sm text-muted">
          <li>{o.howItems.workout(LAURELS.workout)}</li>
          <li>{o.howItems.weekGoal(LAURELS.weekGoal)}</li>
          <li>{o.howItems.challenge(LAURELS.challenge)}</li>
          <li>{o.howItems.record(LAURELS.record)}</li>
        </ul>
      </Card>
    </>
  )
}
