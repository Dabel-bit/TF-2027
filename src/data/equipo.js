// Coaches de TransformaFit. Cada persona con `slug` tiene su página en /equipo/<slug>.
// Para sumar a otra persona: agregarla aquí y su foto en src/assets/img/.

import agustin from '../assets/img/agustin-fritz.webp'

export const equipo = [
  {
    slug: 'agustin-fritz',
    nombre: 'Agustín Fritz',
    cargo: 'Coach',
    imagen: agustin,
    universidades: ['Pontificia Universidad Católica de Chile'],
    formacion: ['Profesor de Educación Física y Salud, Pontificia Universidad Católica de Chile.'],
    areas: ['Entrenamiento funcional', 'Crossfit inicial', 'Fuerza', 'Actividad física inclusiva'],
    resumen: 'Guía los entrenamientos de TransformaFit con foco en la técnica, la progresión y el respeto por el ritmo de cada persona.',
  },
]

// Se muestra como tarjeta sin enlace. Poner en null cuando se sume la segunda persona a `equipo`.
export const COACH_POR_DEFINIR = {
  nombre: 'Segundo coach',
  texto: 'Por definir. Muy pronto te contaremos quién se suma al equipo.',
}

export const buscarCoach = (slug) => equipo.find((p) => p.slug === slug)
