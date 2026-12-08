import { HAIR_COLORS, SHIRT_COLORS, SHOES_COLORS, type AvatarConfig } from '@/domain/avatar'
import { t } from '@/i18n'

const av = t.avatar

/** Nombre legible de un desbloqueo del personaje (ej.: "Gorra", "Color de pelo"). */
export function unlockLabel(
  field: keyof AvatarConfig,
  value: string,
): { label: string; color?: string } {
  const lists: Partial<Record<keyof AvatarConfig, Record<string, string>>> = {
    hair: av.hairStyles,
    eyes: av.eyeStyles,
    facial: av.facials,
    outfit: av.outfits,
    headwear: av.headwears,
    eyewear: av.eyewears,
    extra: av.extras,
  }
  const colors: Partial<Record<keyof AvatarConfig, [string, readonly string[]]>> = {
    hairColor: [av.hairColor, HAIR_COLORS],
    shirtColor: [av.color, SHIRT_COLORS],
    shoesColor: [av.shoes, SHOES_COLORS],
  }
  const c = colors[field]
  if (c) return { label: c[0], color: c[1][Number(value)] }
  return { label: lists[field]?.[value] ?? value }
}
