import { lang } from '.'
import { EASE_LEGS_NOTE } from '@/domain/routine-generator'

/**
 * Nombres de ejercicios y rutinas en el idioma activo. Se traducen al MOSTRAR: en la base quedan
 * en inglés (los ejercicios globales tienen `nameEs`; las rutinas generadas usan esta tabla).
 * Lo que escribe el usuario a mano no está en la tabla y se muestra tal cual.
 */
const ROUTINES_ES: Record<string, string> = {
  'Full Body A': 'Cuerpo completo A',
  'Full Body B': 'Cuerpo completo B',
  'Full Body C': 'Cuerpo completo C',
  'Upper A': 'Tren superior A',
  'Upper B': 'Tren superior B',
  'Lower A': 'Tren inferior A',
  'Lower B': 'Tren inferior B',
  'Chest, Shoulders & Triceps': 'Pecho, hombros y tríceps',
  'Chest, Shoulders & Triceps B': 'Pecho, hombros y tríceps B',
  'Back, Biceps & Core': 'Espalda, bíceps y core',
  'Back, Biceps & Core B': 'Espalda, bíceps y core B',
  'Legs & Calves': 'Piernas y gemelos',
  'Legs & Calves B': 'Piernas y gemelos B',
  'Chest & Triceps': 'Pecho y tríceps',
  'Back & Biceps': 'Espalda y bíceps',
  'Legs & Shoulders': 'Piernas y hombros',
  'Shoulders & Core': 'Hombros y core',
  'Arms & Abs': 'Brazos y abdominales',
  'Arms Blast': 'Brazos explosivos',
  'Biceps & triceps pump': 'Bombeo de bíceps y tríceps',
  'Glutes & Hamstrings': 'Glúteos e isquios',
  'Hip thrusts, hinges & curls': 'Hip thrust, bisagras y curls',
  'Shoulders 3D': 'Hombros 3D',
  'Front, side & rear delts': 'Deltoides anterior, lateral y posterior',
  'Chest Pump': 'Pecho a fondo',
  'Presses, flyes & push-ups': 'Press, aperturas y flexiones',
  'Core Express': 'Core express',
  '15 minutes of abs': '15 minutos de abdominales',
  'Calves & Abs': 'Gemelos y abdominales',
  'The finisher nobody wants to do': 'El cierre que nadie quiere hacer',
  'Full Body Express': 'Cuerpo completo express',
  '30 minutes, whole body': '30 minutos, todo el cuerpo',
  'Home, No Equipment': 'En casa, sin equipo',
  'Bodyweight only': 'Solo peso corporal',
  'Back Width': 'Espalda ancha',
  'Pull-ups, pulldowns & pullovers': 'Dominadas, jalones y pullovers',
  'Back Thickness': 'Espalda densa',
  'Heavy rows & pulls': 'Remos pesados y tirones',
  'Quads Focus': 'Cu\u00e1driceps a fondo',
  'Squats, presses & extensions': 'Sentadillas, prensa y extensiones',
  'Posterior Chain': 'Cadena posterior',
  'Hinges, curls & back extensions': 'Bisagras, curls y lumbares',
  'Biceps Peak': 'B\u00edceps pico',
  'Curls from every angle': 'Curls desde todos los \u00e1ngulos',
  'Triceps Horseshoe': 'Tr\u00edceps herradura',
  'Presses, extensions & dips': 'Press, extensiones y fondos',
  'Capped Shoulders': 'Hombros redondos',
  'Heavy press & lots of laterals': 'Press pesado y muchas laterales',
  'Grip & Forearms': 'Agarre y antebrazos',
  'Stronger grip for every pull': 'M\u00e1s agarre para todos los tirones',
  'Abs Shred': 'Abdominales de acero',
  'Hanging, cables & anti-rotation': 'Colgado, polea y antirrotaci\u00f3n',
  'Glute Builder': 'Gl\u00fateos de acero',
  'Thrusts, kickbacks & abduction': 'Hip thrust, patadas y abducci\u00f3n',
  'Push Day Classic': 'Empuje cl\u00e1sico',
  'Chest, shoulders & triceps': 'Pecho, hombros y tr\u00edceps',
  'Pull Day Classic': 'Tir\u00f3n cl\u00e1sico',
  'Back, rear delts & biceps': 'Espalda, deltoides posterior y b\u00edceps',
  'Leg Day Classic': 'Piernas cl\u00e1sico',
  'Squat, hinge, press & calves': 'Sentadilla, bisagra, prensa y gemelos',
  'Full Body Dumbbells': 'Cuerpo completo con mancuernas',
  'Only a pair of dumbbells': 'Solo un par de mancuernas',
  'Full Body Machines': 'Cuerpo completo en m\u00e1quinas',
  'Easy to learn, safe to push': 'F\u00e1cil de aprender, seguro para exigirse',
  'Smith Machine Session': 'Sesi\u00f3n en Smith',
  'Everything on the Smith machine': 'Todo en la m\u00e1quina Smith',
  'Upper Power': 'Tren superior fuerza',
  'Heavy presses & rows': 'Press y remos pesados',
  'Lower Power': 'Tren inferior fuerza',
  'Heavy squat & deadlift': 'Sentadilla y peso muerto pesados',
  'Big 3 Strength': 'Los 3 grandes',
  'Squat, bench & deadlift': 'Sentadilla, banca y peso muerto',
  'Overhead Strength': 'Fuerza sobre la cabeza',
  'Strict press, push press & pull-ups': 'Press estricto, push press y dominadas',
  'Resistance Band Full Body': 'Cuerpo completo con banda',
  'A band and your body': 'Una banda el\u00e1stica y tu cuerpo',
  'Home Upper Body': 'Tren superior en casa',
  'Push-ups, dips & rows at home': 'Flexiones, fondos y remos en casa',
  'Home Legs': 'Piernas en casa',
  'Squats, lunges & jumps': 'Sentadillas, zancadas y saltos',
  'Kettlebell Only': 'Solo kettlebell',
  'One or two kettlebells': 'Una o dos kettlebells',
  'Upper Express': 'Tren superior express',
  '25 minutes: chest, back & arms': '25 minutos: pecho, espalda y brazos',
  'Lower Express': 'Tren inferior express',
  '25 minutes: legs & glutes': '25 minutos: piernas y gl\u00fateos',
  'Core & Cardio Finisher': 'Cierre de core y cardio',
  '10 minutes to finish strong': '10 minutos para terminar arriba',
  Workout: 'Entrenamiento',
  'New Workout': 'Rutina nueva',
  // Descripciones de las rutinas generadas
  'Squat, press & row': 'Sentadilla, press y remo',
  'Hinge, overhead press & pulldown': 'Bisagra de cadera, press militar y jalón',
  'Variations & glutes': 'Variantes y glúteos',
  'Chest, back, shoulders & arms': 'Pecho, espalda, hombros y brazos',
  'Quads, hamstrings, calves & core': 'Cuádriceps, isquios, gemelos y core',
  'Push & pull variations, rear delts': 'Variantes de empuje y tirón, deltoides posterior',
  'Hip hinge, single-leg & glutes': 'Bisagra de cadera, unilaterales y glúteos',
  'Push day': 'Día de empuje',
  'Pull day + abs': 'Día de tirón + abdominales',
  'Quads, hamstrings, glutes & calves': 'Cuádriceps, isquios, glúteos y gemelos',
  'Push variations': 'Variantes de empuje',
  'Pull variations + abs': 'Variantes de tirón + abdominales',
  'Glutes, single-leg & calves': 'Glúteos, unilaterales y gemelos',
  'Chest & triceps': 'Pecho y tríceps',
  'Back, biceps & core': 'Espalda, bíceps y core',
  'Legs, calves & shoulders': 'Piernas, gemelos y hombros',
  'Shoulders, traps & abs': 'Hombros, trapecios y abdominales',
  'Biceps, triceps & abs': 'Bíceps, tríceps y abdominales',
  [EASE_LEGS_NOTE]:
    'Piernas: arrancá liviano y dejá reps en reserva. Cuando todas las series salgan cómodas, subí de a poco.',
}

/** Nombre (o descripción, o nota) de una rutina en el idioma activo. */
export function routineText(text: string): string
export function routineText(text: string | null | undefined): string | null
export function routineText(text: string | null | undefined): string | null {
  if (text == null) return null
  if (lang !== 'es') return text
  const copy = text.match(/^(.*) \(copy\)$/)
  if (copy) return `${routineText(copy[1]!)} (copia)`
  return ROUTINES_ES[text] ?? text
}

/** Nombre de un ejercicio en el idioma activo (los propios del usuario, como los escribió). */
export function exerciseName(
  ex: { name: string; nameEs?: string | null } | null | undefined,
  fallback = '',
): string {
  if (!ex) return fallback
  return lang === 'es' && ex.nameEs ? ex.nameEs : ex.name
}
