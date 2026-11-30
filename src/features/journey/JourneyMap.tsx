import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Apple,
  ArrowUp,
  BookOpen,
  Brain,
  Crown,
  Dumbbell,
  Landmark,
  Lock,
  Moon,
  type LucideIcon,
} from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { AvatarFigure } from '@/features/avatar/AvatarFigure'
import { useAvatar, useGameState } from '@/features/profile/hooks'
import { CAMPS, type CampId, type CampKind } from '@/domain/journey'
import { ARENAS, arenaIndex, arenaTo } from '@/domain/arenas'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'
import { unlockAll } from '@/lib/preview'
import { CampSheet } from './CampSheet'

const j = t.journey
const o = t.olympus
const ROW = 112
const GAP = 64 // espacio para el cartel de cada arena
const TOP = 230 // lugar para el templo del Olimpo

const KIND_ICON: Record<CampKind, LucideIcon> = {
  history: BookOpen,
  training: Dumbbell,
  nutrition: Apple,
  recovery: Moon,
  mind: Brain,
  myth: Crown,
}

/** x en % (zigzag suave) para la fila i contando desde arriba. */
const xAt = (i: number) => 50 + 26 * Math.sin(i * 0.85)

/**
 * La subida al Olimpo como un sendero (estilo Duolingo): de abajo (campamento base) hacia
 * arriba, con el templo en la cima. Usa los colores del tema, así se ve bien en claro y oscuro.
 */
export function JourneyMap() {
  const game = useGameState()
  const avatar = useAvatar()
  const [open, setOpen] = useState<CampId | null>(null)
  const currentRef = useRef<HTMLDivElement>(null)

  const topRef = useRef<HTMLDivElement>(null)
  // El sendero arranca arriba (con el Olimpo a la vista); los botones flotantes te llevan a tu
  // campamento o de vuelta a la cima.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!game || !avatar) return <Skeleton className="h-[70dvh] rounded-[var(--radius-card)]" />

  const { journey, level } = game
  // Modo de pruebas: todos los campamentos abiertos para leerlos
  const seenLevel = unlockAll ? 100 : level.level
  // De arriba (Olimpo) hacia abajo (base)
  const rows = [...CAMPS].map((c, idx) => ({ camp: c, idx })).reverse()
  // Arenas: cada una arranca con un cartel entre sus campamentos y los de la arena de abajo
  const arenaOfRow = rows.map((r) => arenaIndex(r.camp.level))
  const gapsBefore: number[] = []
  for (let r = 0, n = 0; r < rows.length; r++) {
    if (r > 0 && arenaOfRow[r] !== arenaOfRow[r - 1]) n++
    gapsBefore.push(n)
  }
  const gaps = gapsBefore.at(-1) ?? 0
  const height = TOP + rows.length * ROW + gaps * GAP + 40
  const yAt = (r: number) => TOP + r * ROW + ROW / 2 + gapsBefore[r]! * GAP
  // Un cartel por arena, como título arriba de sus campamentos
  const banners = ARENAS.map((arena, a) => {
    const firstRow = arenaOfRow.indexOf(a)
    if (firstRow < 0) return null
    const y = yAt(firstRow) - ROW / 2 - GAP / 2
    return { arena, a, y }
  }).filter((b) => b !== null)
  const pts = rows.map((_, r) => ({ x: xAt(r), y: yAt(r) }))
  const pathOf = (list: { x: number; y: number }[]) =>
    list
      .map((p, i) => {
        if (i === 0) return `M${p.x},${p.y}`
        const prev = list[i - 1]!
        const my = (prev.y + p.y) / 2
        return `C${prev.x},${my} ${p.x},${my} ${p.x},${p.y}`
      })
      .join(' ')
  // Lo recorrido: desde el campamento base hasta el checkpoint actual
  const currentRow = rows.findIndex((r) => r.idx === journey.index)
  const done = pts.slice(currentRow)

  return (
    <div
      ref={topRef}
      className="relative scroll-mt-4 overflow-hidden rounded-[var(--radius-card)] border border-accent/30"
      style={{
        height,
        // Halo violeta alrededor del sendero y un cielo más intenso arriba, cerca del Olimpo
        background:
          'radial-gradient(70% 45% at 0% 60%, color-mix(in oklab, var(--color-glow) 18%, transparent), transparent 70%), radial-gradient(70% 45% at 100% 30%, color-mix(in oklab, var(--color-glow) 18%, transparent), transparent 70%), radial-gradient(60% 30% at 50% 100%, color-mix(in oklab, var(--color-glow) 22%, transparent), transparent 70%), linear-gradient(to bottom, color-mix(in oklab, var(--color-glow) 30%, var(--color-card)) 0%, var(--color-card) 32%, var(--color-card) 100%)',
        boxShadow: 'inset 0 0 60px -10px color-mix(in oklab, var(--color-glow) 35%, transparent)',
      }}
    >
      {/* El Olimpo: nubes y templo */}
      <svg viewBox="0 0 360 220" className="absolute inset-x-0 top-0 h-[220px] w-full" aria-hidden>
        <defs>
          <linearGradient id="olympus-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#c99a2e" />
          </linearGradient>
          <radialGradient id="olympus-glow">
            <stop offset="0%" stopColor="#fde68a" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#fde68a" stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={180} cy={96} rx={130} ry={80} fill="url(#olympus-glow)" />
        {[
          [70, 170, 60],
          [290, 165, 66],
          [180, 188, 96],
          [30, 140, 36],
          [330, 132, 34],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r! * 0.28} className="fill-bg" opacity={0.85} />
        ))}
        <g transform="translate(180 50)">
          {/* Frontón */}
          <path d="M-70,24 L0,-12 L70,24 Z" fill="url(#olympus-gold)" />
          <path d="M-52,20 L0,-4 L52,20 Z" fill="#fef3c7" opacity={0.55} />
          <rect x={-74} y={24} width={148} height={8} rx={2} fill="url(#olympus-gold)" />
          {/* Columnas acanaladas */}
          {[-60, -36, -12, 12, 36, 60].map((x) => (
            <g key={x}>
              <rect x={x - 6} y={34} width={12} height={62} fill="#fef3c7" />
              <rect x={x - 2.5} y={36} width={1.5} height={58} fill="#e5c76b" opacity={0.7} />
              <rect x={x + 1} y={36} width={1.5} height={58} fill="#e5c76b" opacity={0.7} />
              <rect x={x - 8} y={32} width={16} height={4} rx={1} fill="url(#olympus-gold)" />
              <rect x={x - 8} y={95} width={16} height={4} rx={1} fill="url(#olympus-gold)" />
            </g>
          ))}
          {/* Escalinata */}
          <rect x={-80} y={99} width={160} height={7} rx={1.5} fill="url(#olympus-gold)" />
          <rect x={-88} y={106} width={176} height={7} rx={1.5} fill="#e5c76b" />
        </g>
      </svg>

      {/* Sendero */}
      <svg
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden
      >
        <path
          d={pathOf(pts)}
          fill="none"
          className="stroke-accent/40"
          strokeWidth={6}
          strokeDasharray="1 14"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {done.length > 1 && (
          <path
            d={pathOf(done)}
            fill="none"
            className="stroke-gold"
            strokeWidth={6}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>

      {/* Carteles de las arenas */}
      {banners.map(({ arena, a, y }) => {
        const open = seenLevel >= arena.from
        return (
          <div
            key={arena.id}
            className="absolute inset-x-0 flex justify-center px-4"
            style={{ top: y - 18 }}
          >
            <span
              className={cn(
                'flex h-9 max-w-full items-center gap-2 rounded-full border px-3.5 text-xs font-semibold shadow-sm backdrop-blur',
                open
                  ? 'border-gold/60 bg-card/90 text-fg'
                  : 'border-accent/25 bg-card/80 text-muted',
              )}
            >
              {open ? (
                <Landmark className="size-4 shrink-0 text-success" />
              ) : (
                <Lock className="size-3.5 shrink-0" />
              )}
              <span className="truncate">
                {o.arena(a + 1)} · {o.arenas[arena.id]}
              </span>
              <span className="shrink-0 num font-medium text-subtle">
                {o.levels(arena.from, arenaTo(a))}
              </span>
            </span>
          </div>
        )
      })}

      {/* Checkpoints */}
      {rows.map(({ camp, idx }, r) => {
        const reached = seenLevel >= camp.level
        const current = idx === journey.index
        const Icon = KIND_ICON[camp.kind]
        const text = j.camps[camp.id]
        const x = xAt(r)
        return (
          <div
            key={camp.id}
            ref={current ? currentRef : undefined}
            className="absolute flex w-0 flex-col items-center"
            style={{ left: `${x}%`, top: yAt(r) - 28 }}
          >
            {current && (
              <span className="absolute -top-12 block size-11 overflow-hidden rounded-full border-2 border-gold bg-card-2 shadow-[0_0_22px_rgb(250_204_21/0.45)]">
                <AvatarFigure avatar={avatar} variant="head" className="size-full" />
              </span>
            )}
            <button
              type="button"
              onClick={() => setOpen(camp.id)}
              aria-label={`${text?.name} · ${t.game.levelShort(camp.level)}`}
              className={cn(
                'relative grid size-14 shrink-0 place-items-center rounded-full border-b-4 transition-transform active:translate-y-0.5 active:border-b-2',
                camp.id === 'olympus'
                  ? reached
                    ? 'border-[color-mix(in_oklab,var(--color-gold)_70%,black)] bg-gold text-gold-fg shadow-[0_0_24px_rgb(250_204_21/0.5)]'
                    : 'border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-card))] bg-[color-mix(in_oklab,var(--color-accent)_14%,var(--color-card))] text-accent-2'
                  : reached
                    ? 'border-[color-mix(in_oklab,var(--color-gold)_70%,black)] bg-gold text-gold-fg'
                    : 'border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-card))] bg-[color-mix(in_oklab,var(--color-accent)_14%,var(--color-card))] text-accent-2',
                current && 'ring-4 ring-gold/30',
              )}
            >
              <Icon className="size-6" />
              {!reached && (
                <Lock className="absolute -right-1 -bottom-1 size-5 rounded-full border border-accent/30 bg-card p-0.5 text-accent-2" />
              )}
            </button>
            <span className="mt-1.5 w-28 text-center text-xs leading-tight">
              <span className={cn('block font-semibold', reached ? 'text-fg' : 'text-muted')}>
                {text?.name}
              </span>
              <span className="block num text-subtle">{t.game.levelShort(camp.level)}</span>
            </span>
          </div>
        )
      })}

      <CampSheet campId={open} level={seenLevel} onClose={() => setOpen(null)} />

      {/* Atajos flotantes (en un portal: el contenedor de la pestaña puede tener transform) */}
      {createPortal(
        <div className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] z-30 flex flex-col items-end gap-2 lg:bottom-6">
          {scrolled && (
            <button
              type="button"
              onClick={() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              aria-label={j.toTop}
              className="grid size-12 place-items-center rounded-full border border-border bg-card/95 text-fg shadow-lg backdrop-blur"
            >
              <ArrowUp className="size-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              currentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }
            className="flex h-12 items-center gap-2 rounded-full border border-gold/50 bg-card/95 pr-4 pl-1 text-sm font-semibold shadow-lg backdrop-blur"
          >
            <span className="block size-10 overflow-hidden rounded-full bg-card-2">
              <AvatarFigure avatar={avatar} variant="head" className="size-full" />
            </span>
            {j.toMe}
          </button>
        </div>,
        document.body,
      )}
    </div>
  )
}
