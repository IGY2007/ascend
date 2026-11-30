import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Reorder, useDragControls } from 'motion/react'
import { GripVertical } from 'lucide-react'
import { ExerciseThumbnail } from '@/features/exercises/ExerciseThumbnail'
import type { SessionExerciseView } from '@/services/workout'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'
import { exerciseName } from '@/i18n/names'

const wk = t.workout

/**
 * Lista de ejercicios de la sesión. Tocás uno para ir a él; mantenés las tres rayitas y lo
 * arrastrás para cambiarlo de lugar. El orden se guarda al soltar.
 */
export function ExerciseOrderList({
  exercises,
  currentId,
  onPick,
  onReorder,
}: {
  exercises: SessionExerciseView[]
  currentId: string | null
  onPick: (index: number) => void
  onReorder: (ids: string[]) => void
}) {
  const [order, setOrder] = useState(() => exercises.map((e) => e.id))
  const dragging = useRef(false)
  const key = exercises.map((e) => e.id).join()
  // Si cambian los ejercicios (se agrega o quita uno) y no estás arrastrando, se resincroniza
  useEffect(() => {
    if (!dragging.current) setOrder(key ? key.split(',') : [])
  }, [key])
  const byId = new Map(exercises.map((e) => [e.id, e]))

  return (
    <Reorder.Group axis="y" values={order} onReorder={setOrder} className="space-y-2 pt-1">
      {order.map((id) => {
        const e = byId.get(id)
        if (!e) return null
        return (
          <Row
            key={id}
            se={e}
            active={id === currentId}
            onPick={() => onPick(order.indexOf(id))}
            onDragStart={() => (dragging.current = true)}
            onDragEnd={() => {
              dragging.current = false
              onReorder(order)
            }}
          />
        )
      })}
    </Reorder.Group>
  )
}

function Row({
  se,
  active,
  onPick,
  onDragStart,
  onDragEnd,
}: {
  se: SessionExerciseView
  active: boolean
  onPick: () => void
  onDragStart: () => void
  onDragEnd: () => void
}) {
  const controls = useDragControls()
  const done = se.sets.filter((s) => s.isCompleted).length
  const start = (ev: PointerEvent) => {
    ev.preventDefault()
    onDragStart()
    controls.start(ev)
  }
  return (
    <Reorder.Item
      value={se.id}
      dragListener={false}
      dragControls={controls}
      onDragEnd={onDragEnd}
      whileDrag={{ scale: 1.03, boxShadow: '0 12px 30px -10px rgb(0 0 0 / 0.35)', zIndex: 10 }}
      className={cn(
        'relative flex items-center rounded-2xl border bg-card',
        active ? 'border-accent/50 bg-accent/10' : 'border-border',
      )}
    >
      <button
        type="button"
        onClick={onPick}
        className="flex min-w-0 flex-1 items-center gap-3 py-2.5 pl-3 text-left"
      >
        {se.exercise && <ExerciseThumbnail exercise={se.exercise} className="size-10" />}
        <span className="min-w-0 flex-1 truncate font-medium">
          {exerciseName(se.exercise, se.exerciseNameSnapshot)}
        </span>
        <span
          className={cn(
            'num text-sm',
            done === se.sets.length && done > 0 ? 'text-success' : 'text-muted',
          )}
        >
          {done}/{se.sets.length}
        </span>
      </button>
      <span
        role="button"
        tabIndex={0}
        aria-label={wk.dragHandle}
        onPointerDown={start}
        className="grid h-14 w-12 shrink-0 cursor-grab touch-none place-items-center text-subtle active:cursor-grabbing active:text-fg"
      >
        <GripVertical className="size-5" />
      </span>
    </Reorder.Item>
  )
}
