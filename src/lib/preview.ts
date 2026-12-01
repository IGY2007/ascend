/**
 * Modo de pruebas (solo mientras se construye la app): desbloquea todos los niveles del Olimpo
 * y toda la ropa del personaje para poder verlos. ANTES DEL LANZAMIENTO: quitar este archivo,
 * su interruptor en Ajustes y sus usos (useAvatarProgress, ArenaCard, ArenaList y ArenaPage).
 */
const KEY = 'ascend-unlock-all'

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export const unlockAll: boolean = read()

export function setUnlockAll(on: boolean) {
  if (on) localStorage.setItem(KEY, '1')
  else localStorage.removeItem(KEY)
  window.location.reload()
}
