import { useEffect, useState } from 'react'
import { Pause, Play, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet } from '@/components/ui/sheet'
import {
  totalSeconds,
  WARMUP_GEAR,
  WARMUP_KINDS,
  WARMUP_MINUTES,
  WARMUPS,
  warmupProgress,
  warmupWith,
  type WarmupGear,
  type WarmupKind,
  type WarmupMinutes,
} from '@/domain/warmup'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'

const w = t.warmup
const GEAR_KEY = 'ascend-warmup-gear'

/** Reloj del calentamiento con marcas de tiempo (iOS congela el JS en segundo plano). */
interface Clock {
  startedAt: number
  /** Segundos acumulados antes de la última pausa o salto */
  offset: number
  paused: boolean
}

/** Hora actual (fuera del componente: se usa solo en eventos). */
const nowMs = () => Date.now()

const elapsedOf = (c: Clock, now: number) =>
  c.paused ? c.offset : c.offset + (now - c.startedAt) / 1000

/**
 * Calentamiento guiado: elegís tipo (sugerido según la rutina) y minutos, y la app te va
 * pasando los ejercicios con una cuenta regresiva. No se registra como entrenamiento.
 */
export function WarmupSheet({
  open,
  onOpenChange,
  suggested,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  suggested: WarmupKind
}) {
  const [kind, setKind] = useState<WarmupKind>(suggested)
  const [minutes, setMinutes] = useState<WarmupMinutes>(5)
  const [gear, setGearState] = useState<WarmupGear>(() => {
    try {
      const v = localStorage.getItem(GEAR_KEY)
      return v === 'none' || v === 'band' || v === 'machines' ? v : 'machines'
    } catch {
      return 'machines'
    }
  })
  const setGear = (g: WarmupGear) => {
    setGearState(g)
    localStorage.setItem(GEAR_KEY, g)
  }
  const [clock, setClock] = useState<Clock | null>(null)
  const [now, setNow] = useState(() => Date.now())

  const steps = warmupWith(WARMUPS[kind][minutes], gear)
  const running = clock !== null && !clock.paused
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [running])

  const elapsed = clock ? elapsedOf(clock, now) : 0
  const prog = warmupProgress(steps, elapsed)
  const step = steps[prog.index]!
  const stepTotal = step.seconds
  const stepFrac = clock ? 1 - prog.left / stepTotal : 0

  const togglePause = () => {
    if (!clock) return
    const t0 = nowMs()
    setNow(t0)
    setClock(
      clock.paused
        ? { ...clock, startedAt: t0, paused: false }
        : { ...clock, offset: elapsedOf(clock, t0), paused: true },
    )
  }
  const skip = () => {
    if (!clock) return
    const t0 = nowMs()
    const upTo = steps.slice(0, prog.index + 1).reduce((n, s) => n + s.seconds, 0)
    setNow(t0)
    setClock({ ...clock, startedAt: t0, offset: upTo })
  }

  const seg = <T extends string | number>(
    value: T,
    options: readonly T[],
    label: (v: T) => string,
    onPick: (v: T) => void,
  ) => (
    <div
      className="grid gap-1 rounded-2xl bg-card-2 p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      role="radiogroup"
    >
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onPick(o)}
          className={cn(
            'h-11 rounded-xl text-sm font-semibold transition-colors',
            value === o ? 'bg-accent text-accent-fg' : 'text-muted',
          )}
        >
          {label(o)}
        </button>
      ))}
    </div>
  )

  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={w.title}
      description={clock ? undefined : w.intro}
      onOpen={() => {
        setKind(suggested)
        setClock(null)
      }}
    >
      {!clock ? (
        <>
          <p className="mb-2 px-1 text-sm font-medium text-muted">{w.minutesTitle}</p>
          {seg(minutes, WARMUP_MINUTES, w.minutes, setMinutes)}
          <p className="mt-4 mb-2 px-1 text-sm font-medium text-muted">{w.kindTitle}</p>
          {seg(kind, WARMUP_KINDS, (k) => w.kinds[k], setKind)}
          {kind === suggested && <p className="mt-2 px-1 text-xs text-subtle">{w.suggested}</p>}
          <p className="mt-4 mb-2 px-1 text-sm font-medium text-muted">{w.gearTitle}</p>
          {seg(gear, WARMUP_GEAR, (g) => w.gear[g], setGear)}
          <Button
            block
            size="lg"
            className="mt-4"
            onClick={() => {
              const t0 = nowMs()
              setNow(t0)
              setClock({ startedAt: t0, offset: 0, paused: false })
            }}
          >
            <Play />
            {w.start} · {w.minutes(minutes)}
          </Button>
        </>
      ) : prog.done ? (
        <div className="py-4 text-center">
          <p className="text-xl font-bold">{w.finished}</p>
          <p className="mt-3 rounded-xl bg-card-2 px-3 py-2.5 text-left text-sm leading-relaxed text-muted">
            {w.ramp}
          </p>
          <Button block size="lg" className="mt-5" onClick={() => onOpenChange(false)}>
            {w.done}
          </Button>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-sm font-medium text-muted">{w.stepOf(prog.index + 1, steps.length)}</p>
          <div className="relative mx-auto mt-3 size-48">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="44" className="fill-none stroke-card-2" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="44"
                className="fill-none stroke-gold transition-[stroke-dashoffset] duration-300"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 44}
                strokeDashoffset={2 * Math.PI * 44 * (1 - stepFrac)}
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center">
              <span className="num text-5xl font-bold" aria-live="polite">
                {prog.left}
              </span>
            </span>
          </div>
          <p className="mt-4 text-2xl leading-tight font-bold">{w.moves[step.move].name}</p>
          <p className="mt-1 text-muted">{w.moves[step.move].cue}</p>
          {steps[prog.index + 1] && (
            <p className="mt-3 text-sm text-subtle">
              {w.next(w.moves[steps[prog.index + 1]!.move].name)}
            </p>
          )}
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-card-2">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${(elapsed / totalSeconds(steps)) * 100}%` }}
            />
          </div>
          <p className="mt-1 num text-xs text-subtle">
            {mmss(elapsed)} / {mmss(totalSeconds(steps))}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={togglePause}>
              {clock.paused ? <Play /> : <Pause />}
              {clock.paused ? w.resume : w.pause}
            </Button>
            <Button variant="secondary" onClick={skip}>
              <SkipForward />
              {w.skip}
            </Button>
          </div>
          <Button variant="ghost" block className="mt-2" onClick={() => onOpenChange(false)}>
            {w.stop}
          </Button>
        </div>
      )}
    </Sheet>
  )
}
