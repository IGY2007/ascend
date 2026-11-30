import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'
import type { WarmupKind } from '@/domain/warmup'

const w = t.warmup
const KINDS: WarmupKind[] = ['full', 'upper', 'lower']

/**
 * Calentamiento guiado: una lista para ir tildando. No se registra como entrenamiento; solo
 * prepara el cuerpo (temperatura, movilidad y activación) antes de las series.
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
  const [done, setDone] = useState<Set<number>>(new Set())
  const steps = w.steps[kind]

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={w.title}
      description={w.intro}
      onOpen={() => {
        setKind(suggested)
        setDone(new Set())
      }}
    >
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-card-2 p-1" role="radiogroup">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={kind === k}
            onClick={() => {
              setKind(k)
              setDone(new Set())
            }}
            className={cn(
              'h-11 rounded-xl text-sm font-semibold transition-colors',
              kind === k ? 'bg-accent text-accent-fg' : 'text-muted',
            )}
          >
            {w.kinds[k]}
          </button>
        ))}
      </div>
      <ol className="mt-4 space-y-2">
        {steps.map((s, i) => {
          const checked = done.has(i)
          return (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => {
                  const next = new Set(done)
                  if (checked) next.delete(i)
                  else next.add(i)
                  setDone(next)
                }}
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors',
                  checked ? 'border-gold/50 bg-gold/10' : 'border-border bg-card',
                )}
              >
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full border',
                    checked ? 'border-gold bg-gold text-gold-fg' : 'border-border-strong',
                  )}
                >
                  {checked && <Check className="size-4" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{s.name}</span>
                  <span className="block text-sm text-muted">{s.dose}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 rounded-xl bg-card-2 px-3 py-2.5 text-sm leading-relaxed text-muted">
        {w.ramp}
      </p>
      <Button block className="mt-4" onClick={() => onOpenChange(false)}>
        {w.done}
      </Button>
    </Sheet>
  )
}
