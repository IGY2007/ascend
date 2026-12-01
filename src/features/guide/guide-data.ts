import { useLocalProfile } from '@/features/profile/hooks'
import type { MascotPose } from '@/features/avatar/Mascot'
import type { Sex } from '@/types/models'

/**
 * Tu guía en el juego: Zeus si en el cuestionario elegiste cuerpo masculino, Atenea si elegiste
 * femenino. Las ilustraciones van en public/guides/{zeus|atenea}/{pose}.webp (fondo transparente).
 * Mientras una pose no exista, se muestra Volt en su lugar.
 */
export type GuideId = 'zeus' | 'atenea'
export type GuidePose = MascotPose | 'sleep' | 'sad' | 'statue'

export const GUIDE_INTRO_KEY = 'ascend-guide-intro'

/**
 * Poses ilustradas disponibles. Al sumar una imagen a public/guides/, se agrega acá su pose.
 * (Lista explícita: así la app no pide archivos que no existen.)
 */
export const GUIDE_ART: Record<GuideId, readonly GuidePose[]> = {
  zeus: ['idle'],
  atenea: ['idle'],
}

export const guideOf = (sex: Sex | null | undefined): GuideId =>
  sex === 'female' ? 'atenea' : 'zeus'

/** Imagen de la pose; si esa pose todavía no está ilustrada, la de parado (idle). */
export function guideArt(id: GuideId, pose: GuidePose): string | null {
  const have = GUIDE_ART[id]
  const use = have.includes(pose) ? pose : have.includes('idle') ? 'idle' : null
  return use ? `${import.meta.env.BASE_URL}guides/${id}/${use}.webp` : null
}

export const GUIDE_NAMES: Record<GuideId, string> = { zeus: 'Zeus', atenea: 'Atenea' }

/** El guía de este usuario y el nombre con el que habla (Volt mientras no haya ilustraciones). */
export function useGuide() {
  const profile = useLocalProfile()
  const id = guideOf(profile?.sex)
  const illustrated = GUIDE_ART[id].length > 0
  return { id, name: illustrated ? GUIDE_NAMES[id] : 'Volt', illustrated }
}
