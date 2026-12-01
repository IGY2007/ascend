import { motion, useReducedMotion } from 'motion/react'
import { Mascot, type MascotMood, type MascotPose } from '@/features/avatar/Mascot'
import { cn } from '@/lib/utils'
import { guideArt, useGuide, type GuidePose } from './guide-data'

/** Pose de Volt que reemplaza a cada pose del guía mientras no hay ilustración. */
const FALLBACK: Record<GuidePose, MascotPose> = {
  idle: 'idle',
  wave: 'wave',
  flex: 'flex',
  lift: 'lift',
  think: 'think',
  cheer: 'cheer',
  point: 'point',
  sleep: 'idle',
  sad: 'think',
  statue: 'idle',
}

/** Movimiento suave según el momento (mientras haya una sola ilustración por guía). */
const MOTION: Partial<Record<GuidePose, { y?: number[]; rotate?: number[]; scale?: number[] }>> = {
  idle: { y: [0, -4, 0] },
  cheer: { y: [0, -14, 0], scale: [1, 1.04, 1] },
  flex: { scale: [1, 1.05, 1] },
  wave: { rotate: [0, -4, 4, 0] },
  think: { rotate: [0, -3, 0] },
  point: { rotate: [0, 3, 0] },
  lift: { y: [0, -6, 0] },
}

/** Tu guía (Zeus o Atenea) en la pose pedida. Sin ilustración todavía, aparece Volt. */
export function Guide({
  pose = 'idle',
  mood = 'happy',
  size = 96,
  bounce = false,
  className,
}: {
  pose?: GuidePose
  mood?: MascotMood
  size?: number
  bounce?: boolean
  className?: string
}) {
  const { id, name } = useGuide()
  const reduced = useReducedMotion()
  const src = guideArt(id, pose)
  if (!src)
    return (
      <Mascot size={size} pose={FALLBACK[pose]} mood={mood} bounce={bounce} className={className} />
    )
  return (
    <motion.img
      src={src}
      alt={name}
      width={size}
      height={size}
      draggable={false}
      className={cn('shrink-0 object-contain select-none', className)}
      style={{ width: size, height: size }}
      animate={reduced ? undefined : (MOTION[pose] ?? (bounce ? MOTION.idle : undefined))}
      transition={{ duration: pose === 'cheer' ? 0.9 : 2.4, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}
