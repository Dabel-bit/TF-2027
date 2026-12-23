// Horario semanal, según la publicación "Horario actualizado" de Instagram (septiembre de 2026).
// Se muestra en /clases, en cada clase, en llms.txt y en los datos estructurados.
// `clase` es el slug de src/data/clases.js. Cada bloque dura una hora.

export const DIAS = [
  { id: 'lunes', nombre: 'Lunes', schema: 'Monday' },
  { id: 'martes', nombre: 'Martes', schema: 'Tuesday' },
  { id: 'miercoles', nombre: 'Miércoles', schema: 'Wednesday' },
  { id: 'jueves', nombre: 'Jueves', schema: 'Thursday' },
  { id: 'viernes', nombre: 'Viernes', schema: 'Friday' },
  { id: 'sabado', nombre: 'Sábado', schema: 'Saturday' },
]

const SEMI = 'asesoria-semipersonalizada'
const INICIAL = 'funcional-adulto-inicial'
const INTERMEDIO = 'funcional-adulto-intermedio'
const MUJERES = 'funcional-mujeres-y-disidencias'
const TRANS = 'funcional-trans-y-disidencias'
const CROSSFIT = 'crossfit-inicial'

const b = (dia, inicio, clase) => ({ dia, inicio, clase })

export const HORARIO = [
  b('lunes', '10:00', SEMI), b('lunes', '11:00', SEMI), b('lunes', '18:00', SEMI), b('lunes', '19:00', SEMI), b('lunes', '20:00', CROSSFIT),
  b('martes', '08:00', SEMI), b('martes', '18:00', MUJERES), b('martes', '19:00', INICIAL), b('martes', '20:00', INTERMEDIO),
  b('miercoles', '08:00', SEMI), b('miercoles', '09:00', SEMI), b('miercoles', '10:00', SEMI), b('miercoles', '11:00', SEMI), b('miercoles', '18:00', SEMI), b('miercoles', '19:00', SEMI),
  b('jueves', '18:00', MUJERES), b('jueves', '19:00', TRANS), b('jueves', '20:00', CROSSFIT),
  b('viernes', '08:00', SEMI), b('viernes', '09:00', SEMI), b('viernes', '18:00', SEMI), b('viernes', '19:00', SEMI), b('viernes', '20:00', CROSSFIT),
  b('sabado', '09:30', INTERMEDIO), b('sabado', '10:30', INICIAL), b('sabado', '11:30', MUJERES), b('sabado', '12:30', TRANS),
]

export const termino = (inicio) => {
  const [h, m] = inicio.split(':')
  return `${String(Number(h) + 1).padStart(2, '0')}:${m}`
}

// [{ dia, horas: ['18:00', ...] }] para una clase, en orden de la semana.
export const horarioDe = (slug) =>
  DIAS.map((dia) => ({ dia, horas: HORARIO.filter((h) => h.dia === dia.id && h.clase === slug).map((h) => h.inicio) }))
    .filter((d) => d.horas.length > 0)

export const horarioComoTexto = (slug) =>
  horarioDe(slug).map(({ dia, horas }) => `${dia.nombre.toLowerCase()} ${horas.join(', ')}`).join('; ')
