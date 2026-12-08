import type { MuscleGroup } from '@/types/models'

export type WarmupKind = 'full' | 'upper' | 'lower'
export type WarmupMinutes = 5 | 10
export const WARMUP_KINDS: WarmupKind[] = ['full', 'upper', 'lower']
export const WARMUP_MINUTES: WarmupMinutes[] = [5, 10]

export type WarmupMove =
  | 'cardio'
  | 'bike'
  | 'jacks'
  | 'armCircles'
  | 'passThrough'
  | 'pullApart'
  | 'externalRotation'
  | 'thoracic'
  | 'bandRow'
  | 'inclinePushup'
  | 'deadHang'
  | 'plank'
  | 'catCow'
  | 'hipCircles'
  | 'squat'
  | 'pauseSquat'
  | 'hinge'
  | 'lunge'
  | 'lungeTwist'
  | 'legSwings'
  | 'legSwingsSide'
  | 'glutesBridge'
  | 'calfRaise'
  | 'ankle'
  | 'jogInPlace'
  | 'wallSlide'
  | 'scapPushup'
  | 'ytw'
  | 'superman'
  | 'facePull'
  | 'cableRotation'
  | 'cableRow'

export interface WarmupStep {
  move: WarmupMove
  seconds: number
}

/**
 * Calentamientos armados (temperatura → movilidad → activación). Cada uno dura exactamente lo
 * que dice: 5 o 10 minutos.
 */
export const WARMUPS: Record<WarmupKind, Record<WarmupMinutes, WarmupStep[]>> = {
  full: {
    5: [
      { move: 'cardio', seconds: 60 },
      { move: 'armCircles', seconds: 30 },
      { move: 'squat', seconds: 40 },
      { move: 'hinge', seconds: 30 },
      { move: 'lunge', seconds: 40 },
      { move: 'inclinePushup', seconds: 30 },
      { move: 'plank', seconds: 30 },
      { move: 'jacks', seconds: 40 },
    ],
    10: [
      { move: 'cardio', seconds: 120 },
      { move: 'armCircles', seconds: 40 },
      { move: 'hipCircles', seconds: 40 },
      { move: 'legSwings', seconds: 60 },
      { move: 'squat', seconds: 60 },
      { move: 'hinge', seconds: 45 },
      { move: 'lungeTwist', seconds: 60 },
      { move: 'inclinePushup', seconds: 45 },
      { move: 'catCow', seconds: 30 },
      { move: 'plank', seconds: 40 },
      { move: 'jacks', seconds: 60 },
    ],
  },
  upper: {
    5: [
      { move: 'cardio', seconds: 60 },
      { move: 'armCircles', seconds: 30 },
      { move: 'passThrough', seconds: 40 },
      { move: 'pullApart', seconds: 40 },
      { move: 'externalRotation', seconds: 40 },
      { move: 'thoracic', seconds: 20 },
      { move: 'inclinePushup', seconds: 40 },
      { move: 'deadHang', seconds: 30 },
    ],
    10: [
      { move: 'cardio', seconds: 120 },
      { move: 'armCircles', seconds: 45 },
      { move: 'passThrough', seconds: 60 },
      { move: 'pullApart', seconds: 60 },
      { move: 'externalRotation', seconds: 60 },
      { move: 'thoracic', seconds: 45 },
      { move: 'bandRow', seconds: 60 },
      { move: 'inclinePushup', seconds: 60 },
      { move: 'deadHang', seconds: 45 },
      { move: 'plank', seconds: 45 },
    ],
  },
  lower: {
    5: [
      { move: 'bike', seconds: 60 },
      { move: 'legSwings', seconds: 40 },
      { move: 'squat', seconds: 40 },
      { move: 'glutesBridge', seconds: 40 },
      { move: 'lungeTwist', seconds: 40 },
      { move: 'hinge', seconds: 40 },
      { move: 'calfRaise', seconds: 40 },
    ],
    10: [
      { move: 'bike', seconds: 150 },
      { move: 'legSwings', seconds: 45 },
      { move: 'legSwingsSide', seconds: 45 },
      { move: 'ankle', seconds: 45 },
      { move: 'squat', seconds: 60 },
      { move: 'glutesBridge', seconds: 60 },
      { move: 'lungeTwist', seconds: 60 },
      { move: 'hinge', seconds: 45 },
      { move: 'pauseSquat', seconds: 45 },
      { move: 'calfRaise', seconds: 45 },
    ],
  },
}

const UPPER: MuscleGroup[] = ['chest', 'back', 'shoulders', 'biceps', 'triceps', 'forearms']
const LOWER: MuscleGroup[] = ['quads', 'hamstrings', 'glutes', 'calves']

/** Qué calentamiento conviene según los músculos de la rutina de hoy. */
export function warmupFor(muscles: (MuscleGroup | null | undefined)[]): WarmupKind {
  const up = muscles.some((m) => m && UPPER.includes(m))
  const low = muscles.some((m) => m && LOWER.includes(m))
  if (up && !low) return 'upper'
  if (low && !up) return 'lower'
  return 'full'
}

export interface WarmupProgress {
  index: number
  /** Segundos que faltan del paso actual. */
  left: number
  done: boolean
}

/** En qué paso vas según los segundos transcurridos (se calcula con la hora, no con un contador). */
export function warmupProgress(steps: WarmupStep[], elapsed: number): WarmupProgress {
  let acc = 0
  for (let i = 0; i < steps.length; i++) {
    acc += steps[i]!.seconds
    if (elapsed < acc) return { index: i, left: Math.ceil(acc - elapsed), done: false }
  }
  return { index: steps.length - 1, left: 0, done: true }
}

export const totalSeconds = (steps: WarmupStep[]) => steps.reduce((n, s) => n + s.seconds, 0)

// ---------------------------------------------------------------- material

/** Con qué calentás: solo el cuerpo, una banda elástica o las máquinas del gimnasio. */
export type WarmupGear = 'none' | 'band' | 'machines'
export const WARMUP_GEAR: WarmupGear[] = ['none', 'band', 'machines']

/** Reemplazos según el material (lo que no está en la lista queda igual). */
const SWAPS: Record<WarmupGear, Partial<Record<WarmupMove, WarmupMove>>> = {
  none: {
    cardio: 'jogInPlace',
    bike: 'jogInPlace',
    passThrough: 'wallSlide',
    pullApart: 'scapPushup',
    externalRotation: 'ytw',
    bandRow: 'superman',
    deadHang: 'wallSlide',
  },
  band: {
    cardio: 'jogInPlace',
    bike: 'jogInPlace',
    deadHang: 'scapPushup',
  },
  machines: {
    passThrough: 'armCircles',
    pullApart: 'facePull',
    externalRotation: 'cableRotation',
    bandRow: 'cableRow',
  },
}

/** El calentamiento adaptado al material elegido (mismos tiempos, ejercicios posibles). */
export function warmupWith(steps: WarmupStep[], gear: WarmupGear): WarmupStep[] {
  const out: WarmupStep[] = []
  for (const s of steps) {
    const move = SWAPS[gear][s.move] ?? s.move
    // Si el reemplazo repite el paso anterior, se suman los segundos
    const prev = out.at(-1)
    if (prev && prev.move === move) prev.seconds += s.seconds
    else out.push({ move, seconds: s.seconds })
  }
  return out
}
