// llms.txt: resumen del sitio en Markdown para asistentes de IA.
// Se genera en el build a partir de los mismos datos del sitio, para que nunca se desactualice.

import { NEGOCIO, SITE_URL, direccionCompleta } from '../data/negocio.js'
import { PLANES, VIGENCIA_GRUPALES, clavesDe, pesos, textoSesiones } from '../data/planes.js'
import { clases } from '../data/clases.js'
import { esDeMuestra, horarioComoTexto } from '../data/horario.js'
import { equipo } from '../data/equipo.js'
import { todasLasPreguntas } from '../data/preguntas.js'

const listaPlanes = (grupo) =>
  clavesDe(grupo).map((c) => {
    const p = PLANES[c]
    return `- ${p.nombre}: ${pesos(p.monto)} CLP, ${textoSesiones(p.sesiones)}${p.jornada ? `, jornada ${p.jornada}` : ''}. ${p.detalle}`
  })

export const generarLlmsTxt = () => {
  const lineas = [
    `# ${NEGOCIO.nombre}`,
    '',
    `> ${NEGOCIO.descripcion}`,
    '',
    '## Contacto y ubicación',
    `- Dirección: ${direccionCompleta()}, ${NEGOCIO.direccion.region}, Chile. Cerca del ${NEGOCIO.metro}.`,
    `- WhatsApp y teléfono: ${NEGOCIO.telefono} (https://wa.me/${NEGOCIO.whatsapp})`,
    NEGOCIO.correo ? `- Correo: ${NEGOCIO.correo}` : null,
    `- Instagram: ${NEGOCIO.instagram}`,
    `- Contratar packs o clases sueltas y reservar en línea: ${NEGOCIO.reservasOnline}`,
    `- Cómo agendar: ${SITE_URL}/agenda`,
    '',
    '## Clases',
    ...clases.map((c) => {
      const horario = horarioComoTexto(c.slug)
      return `- [${c.nombre}](${SITE_URL}/clases/${c.slug}): ${c.resumen} Nivel: ${c.nivel.toLowerCase()}. ${horario ? `Horario${esDeMuestra(c.slug) ? ' por confirmar' : ''}: ${horario}.` : 'Horario: se coordina por WhatsApp.'}`
    }),
    '',
    `## Valores de clases grupales (vigentes hasta el ${VIGENCIA_GRUPALES})`,
    ...listaPlanes('grupal'),
    '',
    '## Valores de asesoría semipersonalizada',
    ...listaPlanes('semi'),
    '',
    '## Valores de asesoría offline',
    ...listaPlanes('offline'),
    '',
    '## Equipo',
    ...equipo.map((p) => `- [${p.nombre}](${SITE_URL}/equipo/${p.slug}), ${p.cargo.toLowerCase()}. ${p.formacion.join(' ')}`),
    '',
    '## Preguntas frecuentes',
    ...todasLasPreguntas.flatMap((q) => [`### ${q.pregunta}`, q.respuesta, '']),
    '## Páginas',
    `- [Clases y horario](${SITE_URL}/clases)`,
    `- [Equipo](${SITE_URL}/equipo)`,
    `- [Valores](${SITE_URL}/valores)`,
    `- [Preguntas frecuentes](${SITE_URL}/preguntas-frecuentes)`,
    `- [Ubicación](${SITE_URL}/ubicacion)`,
    `- [Contacto](${SITE_URL}/contacto)`,
  ]
  // null = dato pendiente en la ficha del negocio: se omite la línea.
  return lineas.filter((l) => l !== null).join('\n') + '\n'
}
