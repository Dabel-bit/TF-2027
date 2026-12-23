// Páginas de clases (/clases/<slug>). El primer párrafo (`intro`) es "citable": qué es, para
// quién, dónde y cuánto cuesta, que es lo que extraen Google y los asistentes de IA.
//
// planes: claves de src/data/planes.js. El horario se toma de src/data/horario.js.

import { PLANES, clavesDe, desde, pesos } from './planes.js'
import { esDeMuestra, horarioComoTexto } from './horario.js'

const GRUPALES = clavesDe('grupal')
const SEMI = clavesDe('semi')
const DESDE_GRUPAL = `La clase suelta cuesta ${pesos(PLANES.claseSuelta.monto)} y los packs mensuales parten en ${pesos(PLANES.pack4.monto)} por 4 clases.`
const LUGAR = 'en Seminario 176, Providencia, cerca del Metro Parque Bustamante'

const faqHorario = (slug) => ({
  pregunta: '¿Qué días y a qué hora es?',
  respuesta: esDeMuestra(slug)
    ? `El horario está por confirmar. De forma referencial: ${horarioComoTexto(slug)}. Escríbenos por WhatsApp antes de venir.`
    : `Los horarios son: ${horarioComoTexto(slug)}. Cada bloque dura una hora. Confirma los cupos por WhatsApp antes de venir.`,
})

export const clases = [
  {
    slug: 'funcional-adulto-inicial',
    nombre: 'Entrenamiento funcional adulto inicial',
    nombreCorto: 'Funcional adulto inicial',
    nivel: 'Inicial',
    titulo: 'Entrenamiento funcional para principiantes en Providencia',
    descripcion: `Clases grupales de entrenamiento funcional para adultos que empiezan desde cero en Providencia, Metro Parque Bustamante. Desde ${pesos(PLANES.claseSuelta.monto)}.`,
    resumen: 'Para empezar desde cero o volver después de una pausa. Sin experiencia previa.',
    intro: `TransformaFit ofrece clases grupales de entrenamiento funcional para adultos de nivel inicial ${LUGAR}. No necesitas experiencia ni llegar en forma. ${DESDE_GRUPAL}`,
    paraQuien: ['Nunca has entrenado y quieres partir con acompañamiento.', 'Dejaste de entrenar hace un tiempo y quieres volver.', 'Los gimnasios grandes no te acomodan y prefieres un grupo cercano.'],
    comoEs: ['Trabajamos los movimientos base: sentadillas, empujes, tracciones, bisagra de cadera y trabajo de zona media.', 'Primero la técnica, después la carga. Cada ejercicio tiene una versión que se ajusta a tu punto de partida.'],
    planes: GRUPALES,
    faq: [
      { pregunta: '¿Necesito tener experiencia?', respuesta: 'No. Esta clase está pensada para quienes parten desde cero o retoman después de una pausa.' },
      faqHorario('funcional-adulto-inicial'),
    ],
  },
  {
    slug: 'funcional-adulto-intermedio',
    nombre: 'Entrenamiento funcional adulto intermedio',
    nombreCorto: 'Funcional adulto intermedio',
    nivel: 'Intermedio',
    titulo: 'Entrenamiento funcional intermedio en Providencia',
    descripcion: `Entrenamiento funcional grupal para adultos con experiencia en Providencia: fuerza y acondicionamiento cerca del Metro Parque Bustamante. Desde ${pesos(PLANES.claseSuelta.monto)}.`,
    resumen: 'Para quienes ya manejan la técnica básica y quieren más carga y más desafío.',
    intro: `TransformaFit ofrece clases grupales de entrenamiento funcional para adultos de nivel intermedio ${LUGAR}. Son para quienes ya conocen los movimientos básicos y quieren progresar. ${DESDE_GRUPAL}`,
    paraQuien: ['Ya entrenas y dominas los movimientos básicos.', 'Pasaste por el nivel inicial y quieres dar el siguiente paso.', 'Buscas mejorar tu fuerza y tu resistencia con un grupo que te empuje.'],
    comoEs: ['Combinamos trabajo de fuerza, como sentadillas y press, con acondicionamiento metabólico de intensidad variable.', 'La carga y la intensidad se ajustan a cada persona: compites con tu versión anterior, no con el resto.'],
    planes: GRUPALES,
    faq: [
      { pregunta: '¿Cómo sé si estoy en nivel intermedio?', respuesta: 'Si ya haces sentadillas, press y peso muerto con buena técnica, probablemente sí. Si tienes dudas, escríbenos y te orientamos.' },
      faqHorario('funcional-adulto-intermedio'),
    ],
  },
  {
    slug: 'funcional-mujeres-y-disidencias',
    nombre: 'Entrenamiento funcional mujeres y disidencias',
    nombreCorto: 'Funcional mujeres y disidencias',
    nivel: 'Inicial',
    titulo: 'Entrenamiento para mujeres y disidencias en Providencia',
    descripcion: `Clases de entrenamiento funcional para mujeres y disidencias en un espacio seguro de Providencia, Metro Parque Bustamante. Desde ${pesos(PLANES.claseSuelta.monto)}.`,
    resumen: 'Un grupo para mujeres y disidencias donde entrenar con comodidad y sin miradas de más.',
    intro: `TransformaFit ofrece clases grupales de entrenamiento funcional para mujeres y disidencias ${LUGAR}, en un espacio seguro y de nivel inicial. ${DESDE_GRUPAL}`,
    paraQuien: ['Eres mujer o parte de las disidencias y quieres un grupo donde sentirte en confianza.', 'Has evitado los gimnasios por incomodidad o malas experiencias.', 'Quieres aprender a entrenar fuerza desde cero.'],
    comoEs: ['Entrenamos fuerza, movilidad y acondicionamiento, con explicaciones claras y opciones para cada ejercicio.', 'Nadie comenta tu cuerpo ni tu peso. El foco está en lo que aprendes y en cómo te sientes.'],
    planes: GRUPALES,
    faq: [
      { pregunta: '¿Quiénes pueden participar?', respuesta: 'Mujeres y personas de las disidencias sexuales y de género. No necesitas experiencia previa.' },
      faqHorario('funcional-mujeres-y-disidencias'),
    ],
  },
  {
    slug: 'funcional-trans-y-disidencias',
    nombre: 'Entrenamiento funcional trans y disidencias',
    nombreCorto: 'Funcional trans y disidencias',
    nivel: 'Intermedio',
    titulo: 'Gimnasio para personas trans y disidencias en Santiago',
    descripcion: `Entrenamiento funcional para personas trans y disidencias LGBTIAQ+ en Providencia, Santiago. Un espacio seguro que respeta tu nombre y pronombres. Desde ${pesos(PLANES.claseSuelta.monto)}.`,
    resumen: 'Un espacio seguro para personas trans y disidencias, donde se respetan tu nombre y tus pronombres.',
    intro: `TransformaFit ofrece clases grupales de entrenamiento funcional para personas trans y disidencias LGBTIAQ+ ${LUGAR}. Es un espacio seguro, de nivel intermedio, donde se respetan tu nombre y tus pronombres. ${DESDE_GRUPAL}`,
    paraQuien: ['Eres una persona trans, no binaria o de las disidencias y quieres entrenar sin dar explicaciones.', 'Buscas un grupo donde tu identidad no sea tema, salvo que tú quieras.', 'Ya tienes algo de base y quieres progresar en fuerza.'],
    comoEs: ['Te llamamos por tu nombre y tus pronombres desde el primer mensaje.', 'Combinamos fuerza y acondicionamiento, y adaptamos los ejercicios a lo que tu cuerpo necesite ese día.'],
    planes: GRUPALES,
    faq: [
      { pregunta: '¿Puedo ir si estoy empezando a entrenar?', respuesta: 'Sí. El grupo es de nivel intermedio, pero escríbenos y vemos si te conviene partir aquí o en el grupo de mujeres y disidencias, que es de nivel inicial.' },
      { pregunta: '¿Tengo que contar mi historia o mostrar documentos?', respuesta: 'No. Solo dinos cómo te llamas y qué pronombres usas.' },
      faqHorario('funcional-trans-y-disidencias'),
    ],
  },
  {
    slug: 'funcional-senior-70',
    nombre: 'Entrenamiento funcional senior +70',
    nombreCorto: 'Funcional senior +70',
    nivel: 'Senior',
    titulo: 'Gimnasia y fuerza para mayores de 70 en Providencia',
    descripcion: 'Entrenamiento funcional para personas mayores de 70 años en Providencia: fuerza, equilibrio y movilidad en grupo, cerca del Metro Parque Bustamante.',
    resumen: 'Fuerza, equilibrio y movilidad para personas de 70 años o más, a un ritmo cuidado.',
    intro: `TransformaFit ofrece entrenamiento funcional grupal para personas de 70 años o más ${LUGAR}, enfocado en fuerza, equilibrio y movilidad para la vida diaria. ${DESDE_GRUPAL}`,
    paraQuien: ['Tienes 70 años o más y quieres mantener tu fuerza y tu autonomía.', 'Quieres moverte en grupo, con acompañamiento cercano.', 'Buscas una actividad para tu mamá, tu papá o tus abuelos.'],
    comoEs: ['Practicamos movimientos útiles para el día a día: levantarse de una silla, cargar bolsas, subir escaleras y mantener el equilibrio.', 'Avanzamos con calma y con apoyos cuando hacen falta. Si tienes una condición de salud, consulta antes con tu equipo médico y cuéntanos.'],
    planes: GRUPALES,
    faq: [
      faqHorario('funcional-senior-70'),
      { pregunta: '¿Hay que tener experiencia o buen estado físico?', respuesta: 'No. Adaptamos cada ejercicio a la persona. Si tienes alguna condición de salud, consulta antes con tu equipo médico.' },
    ],
  },
  {
    slug: 'crossfit-inicial',
    nombre: 'Crossfit inicial',
    nombreCorto: 'Crossfit inicial',
    nivel: 'Inicial',
    titulo: 'Crossfit para principiantes en Providencia',
    descripcion: `Clases de crossfit inicial en Providencia, cerca del Metro Parque Bustamante. Aprende la técnica a tu ritmo y gestiona la intensidad. Desde ${pesos(PLANES.claseSuelta.monto)}.`,
    resumen: 'Aprende crossfit a tu ritmo: fuerza, gimnasia y cardio con una intensidad que tú manejas.',
    intro: `TransformaFit ofrece clases de crossfit inicial ${LUGAR}, para aprender la técnica a tu ritmo y a gestionar la intensidad. ${DESDE_GRUPAL}`,
    paraQuien: ['Te llama la atención el crossfit, pero te intimida empezar.', 'Quieres aprender levantamientos y gimnasia con una base sólida.', 'Te gustan los entrenamientos variados y en grupo.'],
    comoEs: ['Alternamos días de fuerza, de gimnasia y de cardio por intervalos.', 'Cada entrenamiento se escala a tu nivel. La meta es superar tus propias barreras, con buena técnica.'],
    planes: GRUPALES,
    faq: [
      { pregunta: '¿El crossfit es para principiantes?', respuesta: 'Este grupo sí. Partimos por la técnica y ajustamos los pesos y la intensidad a cada persona.' },
      faqHorario('crossfit-inicial'),
    ],
  },
  {
    slug: 'asesoria-semipersonalizada',
    nombre: 'Asesoría semipersonalizada',
    nombreCorto: 'Asesoría semipersonalizada',
    nivel: 'Todos los niveles',
    titulo: 'Entrenamiento semipersonalizado en Providencia',
    descripcion: `Asesoría de entrenamiento semipersonalizada en Providencia, con horarios AM y PM. Packs de 4, 8 y 12 sesiones desde ${pesos(desde(SEMI))}.`,
    resumen: 'Entrenamiento enfocado en tus objetivos, en grupos reducidos y con horarios AM y PM.',
    intro: `TransformaFit ofrece asesorías de entrenamiento semipersonalizadas ${LUGAR}, enfocadas en tus necesidades y con horarios en la mañana y en la tarde. Los packs parten en ${pesos(desde(SEMI))} por ${PLANES.sinLimitesBasico.sesiones} sesiones.`,
    paraQuien: ['Tienes un objetivo específico y quieres un plan pensado para ti.', 'Prefieres más atención que en una clase grupal.', 'Necesitas flexibilidad para combinar mañanas y tardes.'],
    comoEs: ['Entrenas con pocas personas, y cada una sigue su propia planificación con apoyo del coach.', 'Eliges pack AM, PM o Sin Límites, que combina ambas jornadas.'],
    planes: SEMI,
    faq: [
      { pregunta: '¿Qué diferencia hay entre los packs AM, PM y Sin Límites?', respuesta: 'Los packs AM se usan en los bloques de la mañana y los PM en los de la tarde. Los packs Sin Límites permiten combinar ambas jornadas.' },
      faqHorario('asesoria-semipersonalizada'),
    ],
  },
  {
    slug: 'asesoria-offline',
    nombre: 'Asesoría offline',
    nombreCorto: 'Asesoría offline',
    nivel: 'Todos los niveles',
    titulo: 'Asesoría de entrenamiento offline en Santiago',
    descripcion: `Planificación de entrenamiento para seguir por tu cuenta, con evaluación presencial en Providencia. La evaluación inicial cuesta ${pesos(PLANES.evaluacionOffline.monto)}.`,
    resumen: 'Una planificación para entrenar por tu cuenta, a partir de una evaluación presencial.',
    intro: `La asesoría offline de TransformaFit es una planificación para entrenar por tu cuenta, donde y cuando quieras. Parte con una evaluación presencial ${LUGAR}, que cuesta ${pesos(PLANES.evaluacionOffline.monto)}.`,
    paraQuien: ['Ya tienes dónde entrenar y te falta un plan.', 'Tus horarios no calzan con las clases.', 'Quieres entrenar con autonomía, pero con una guía.'],
    comoEs: ['Partimos con una evaluación presencial para conocer tu punto de partida y tus objetivos.', 'Con esa información se arma una planificación para que la sigas por tu cuenta.'],
    planes: ['evaluacionOffline'],
    faq: [
      { pregunta: '¿La evaluación es presencial?', respuesta: `Sí. Se hace en Seminario 176, Providencia, y cuesta ${pesos(PLANES.evaluacionOffline.monto)}.` },
      { pregunta: '¿Cuánto cuesta la planificación?', respuesta: 'Escríbenos por WhatsApp y te contamos los valores de la planificación.' },
    ],
  },
]

export const buscarClase = (slug) => clases.find((c) => c.slug === slug)
