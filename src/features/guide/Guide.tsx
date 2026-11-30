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
      animate={bounce && !reduced ? { y: [0, -4, 0] } : undefined}
      transition={bounce ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : undefined}
    />
  )
}
