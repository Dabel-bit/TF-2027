// Valores vigentes (CLP). Se usan en /valores, en cada clase, en las preguntas frecuentes,
// en llms.txt y en los datos estructurados: cambiarlos solo aquí.
//
// Fuentes:
//   - Asesorías: packs-clases.jpeg (captura de la app de reservas).
//   - Clases grupales: publicación "Valores 2026" en Instagram, vigente hasta el 31-12-2026.
//     Revisar ambas tablas antes de publicar con los valores 2027.

export const VIGENCIA_GRUPALES = '31 de diciembre de 2026'

// jornada: 'AM' | 'PM' | 'AM y PM'. etiqueta: 'Popular' | 'Oferta' (como en la app).
export const PLANES = {
  claseSuelta: { grupo: 'grupal', nombre: 'Clase suelta', monto: 8000, sesiones: 1, detalle: 'Para entrenar un día puntual.' },
  pack4: { grupo: 'grupal', nombre: 'Pack 4 clases', monto: 25000, sesiones: 4, detalle: 'Ideal para entrenar una vez por semana.' },
  pack8: { grupo: 'grupal', nombre: 'Pack 8 clases', monto: 45000, sesiones: 8, detalle: 'Ideal para entrenar dos veces por semana.' },
  pack12: { grupo: 'grupal', nombre: 'Pack 12 clases', monto: 60000, sesiones: 12, detalle: 'Ideal para entrenar tres veces por semana.' },

  amPro: { grupo: 'semi', nombre: 'Asesoría AM Pro', monto: 70000, sesiones: 8, jornada: 'AM', detalle: 'Entrenamiento enfocado en tus necesidades, dos veces por semana.' },
  amBimensual: { grupo: 'semi', nombre: 'Pack bimensual asesoría AM', monto: 75000, sesiones: 8, jornada: 'AM', etiqueta: 'Oferta', detalle: 'Para entrenar una vez por semana, pagando dos meses.' },
  amFull: { grupo: 'semi', nombre: 'Asesoría AM Full', monto: 76000, sesiones: 12, jornada: 'AM', etiqueta: 'Oferta', detalle: '12 clases a tu elección.' },
  pmPro: { grupo: 'semi', nombre: 'Asesoría PM Pro', monto: 76500, sesiones: 8, jornada: 'PM', detalle: 'Entrenamiento enfocado en tus necesidades, dos veces por semana.' },
  pmFull: { grupo: 'semi', nombre: 'Asesoría PM Full', monto: 108000, sesiones: 12, jornada: 'PM', etiqueta: 'Popular', detalle: '12 clases a tu elección.' },
  sinLimitesBasico: { grupo: 'semi', nombre: 'Pack Sin Límites Básico', monto: 55000, sesiones: 4, jornada: 'AM y PM', detalle: 'Para quienes están probando el gimnasio.' },
  sinLimitesPro: { grupo: 'semi', nombre: 'Pack Sin Límites Pro', monto: 76500, sesiones: 8, jornada: 'AM y PM', etiqueta: 'Popular', detalle: 'Dos veces por semana, con mayor flexibilidad horaria.' },
  sinLimitesFull: { grupo: 'semi', nombre: 'Pack Sin Límites Full', monto: 110000, sesiones: 12, jornada: 'AM y PM', etiqueta: 'Popular', detalle: 'Tres veces por semana, según tu disponibilidad.' },

  evaluacionOffline: { grupo: 'offline', nombre: 'Evaluación asesoría offline', monto: 12000, sesiones: 1, detalle: 'Evaluación presencial para planificar tu asesoría offline.' },
}

export const clavesDe = (grupo) => Object.keys(PLANES).filter((c) => PLANES[c].grupo === grupo)

// Agrupa miles con punto a mano: Intl puede variar entre Node (prerender) y el navegador.
export const pesos = (monto) => `$${String(monto).replace(/\B(?=(\d{3})+$)/g, '.')}`

export const textoSesiones = (n) => (n === 1 ? '1 sesión' : `${n} sesiones`)

// Más económico de un grupo de planes, para los "desde".
export const desde = (claves) => Math.min(...claves.map((c) => PLANES[c].monto))
