// Preguntas frecuentes generales (/preguntas-frecuentes). Respuestas cortas y con datos
// concretos: son las que citan Google y los asistentes de IA.
//
// Las reglas de inscripción y de recuperación de clases vienen de la publicación de Instagram
// "Inscripciones en TransformaFit" (mayo de 2026).
//
// Preguntas recomendadas que faltan porque requieren datos del gimnasio:
//   - ¿Qué formas de pago aceptan?
//   - ¿Hay clase de prueba? (en octubre de 2026 fue una promoción)
//   - ¿Hay camarines, duchas o estacionamiento de bicicletas?
//   - ¿El espacio es accesible para sillas de ruedas?

import { NEGOCIO, direccionCompleta } from './negocio.js'
import { PLANES as P, pesos } from './planes.js'

export const categoriasPreguntas = [
  {
    titulo: 'Antes de empezar',
    preguntas: [
      {
        pregunta: '¿Necesito experiencia o estar en forma para entrenar?',
        respuesta: 'No. Puedes empezar desde cero en los grupos de nivel inicial. Cada ejercicio se adapta a tu punto de partida y avanzas a tu ritmo.',
        enlace: '/clases/funcional-adulto-inicial',
      },
      {
        pregunta: '¿Qué es un home gym?',
        respuesta: 'Es un gimnasio de escala pequeña, con grupos reducidos y trato cercano. En TransformaFit quien te entrena conoce tu nombre, tus objetivos y tu progreso.',
      },
      {
        pregunta: '¿TransformaFit es un espacio seguro para personas trans y LGBTIAQ+?',
        respuesta: 'Sí. Es un espacio pensado para adultos, mujeres, personas trans y disidencias LGBTIAQ+. Respetamos tu nombre y tus pronombres, y tenemos grupos específicos de mujeres y disidencias, y de trans y disidencias.',
        enlace: '/clases/funcional-trans-y-disidencias',
      },
      {
        pregunta: '¿Qué clase me conviene?',
        respuesta: 'Si partes desde cero, elige un grupo inicial. Si ya entrenas, prueba el intermedio. Si tienes 70 años o más, hay un grupo senior. Si buscas un plan para un objetivo específico, te conviene una asesoría. Si tienes dudas, escríbenos y te orientamos.',
        enlace: '/clases',
      },
      {
        pregunta: '¿Qué llevo a mi primera clase?',
        respuesta: 'Ropa cómoda, zapatillas, agua y una toalla. Si tienes una lesión o una condición de salud, cuéntanos antes de empezar.',
      },
    ],
  },
  {
    titulo: 'Valores e inscripción',
    preguntas: [
      {
        pregunta: '¿Cuánto cuestan las clases?',
        respuesta: `La clase grupal suelta cuesta ${pesos(P.claseSuelta.monto)}. Los packs grupales cuestan ${pesos(P.pack4.monto)} por 4 clases, ${pesos(P.pack8.monto)} por 8 y ${pesos(P.pack12.monto)} por 12. Las asesorías semipersonalizadas parten en ${pesos(P.sinLimitesBasico.monto)} por 4 sesiones.`,
        enlace: '/valores',
      },
      {
        pregunta: '¿Cuándo son las inscripciones?',
        respuesta: 'Desde el día 27 del mes anterior hasta el día 3 del mes en que quieres entrenar. Inscribirte en ese periodo te asegura cupo y te permite elegir horarios.',
      },
      {
        pregunta: '¿Me puedo inscribir fuera de ese plazo?',
        respuesta: 'Sí, pero deberás elegir entre los horarios y cupos que queden disponibles.',
      },
      {
        pregunta: '¿Cuánto dura mi plan?',
        respuesta: 'Tu plan dura 30 días desde tu primer entrenamiento agendado.',
      },
      {
        pregunta: '¿Qué pasa si falto a una clase?',
        respuesta: 'Puedes reagendarla dentro de los 30 días que dura tu plan. Después de ese plazo, la clase se pierde.',
      },
    ],
  },
  {
    titulo: 'Agenda y ubicación',
    preguntas: [
      {
        pregunta: '¿Cómo agendo una clase?',
        respuesta: `En línea, en GymHub (${NEGOCIO.reservasOnline}): entras con tu teléfono, contratas un pack o una clase suelta y reservas tu horario. Si tienes dudas, escríbenos por WhatsApp al ${NEGOCIO.telefono}.`,
        enlace: '/agenda',
      },
      {
        pregunta: '¿Dónde está TransformaFit?',
        respuesta: `En ${direccionCompleta()}, cerca del ${NEGOCIO.metro}.`,
        enlace: '/ubicacion',
      },
    ],
  },
]

export const todasLasPreguntas = categoriasPreguntas.flatMap((c) => c.preguntas)
