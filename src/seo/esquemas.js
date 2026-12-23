// Datos estructurados schema.org (JSON-LD).
// Validar con https://search.google.com/test/rich-results y https://validator.schema.org/
//
// Todas las páginas incluyen la ficha del gimnasio y del sitio; cada página agrega sus nodos.

import { NEGOCIO, SITE_URL } from '../data/negocio.js'
import { PLANES, pesos, textoSesiones } from '../data/planes.js'
import { clases } from '../data/clases.js'
import { esDeMuestra, horarioDe, termino } from '../data/horario.js'

const ID_GIMNASIO = `${SITE_URL}/#gimnasio`
const ID_SITIO = `${SITE_URL}/#sitio`
const absoluta = (ruta) => new URL(ruta, SITE_URL).href
const idClase = (c) => `${absoluta(`/clases/${c.slug}`)}#clase`

const montos = Object.values(PLANES).map((p) => p.monto)

const gimnasio = () => {
  const { calle, comuna, region, codigoPostal, pais } = NEGOCIO.direccion
  return {
    '@type': 'ExerciseGym',
    '@id': ID_GIMNASIO,
    name: NEGOCIO.nombre,
    alternateName: NEGOCIO.nombreLargo,
    description: NEGOCIO.descripcion,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone: NEGOCIO.telefono,
    ...(NEGOCIO.correo && { email: NEGOCIO.correo }),
    priceRange: `${pesos(Math.min(...montos))} - ${pesos(Math.max(...montos))}`,
    currenciesAccepted: 'CLP',
    address: {
      '@type': 'PostalAddress',
      streetAddress: calle,
      addressLocality: comuna,
      addressRegion: region,
      ...(codigoPostal && { postalCode: codigoPostal }),
      addressCountry: pais,
    },
    hasMap: NEGOCIO.mapa,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'reservas',
      telephone: NEGOCIO.telefono,
      url: absoluta('/agenda'),
      availableLanguage: 'es',
    },
    potentialAction: { '@type': 'ReserveAction', name: 'Reservar una clase', target: NEGOCIO.reservasOnline },
    areaServed: { '@type': 'City', name: 'Santiago' },
    knowsAbout: [
      'Entrenamiento funcional', 'Crossfit para principiantes', 'Entrenamiento de fuerza',
      'Entrenamiento para mujeres y disidencias', 'Entrenamiento para personas trans',
      'Entrenamiento para personas mayores', 'Asesoría de entrenamiento',
    ],
    makesOffer: clases.map((c) => ({ '@type': 'Offer', itemOffered: { '@id': idClase(c), '@type': 'Service', name: c.nombre } })),
    sameAs: [NEGOCIO.instagram],
  }
}

const sitio = () => ({
  '@type': 'WebSite',
  '@id': ID_SITIO,
  name: NEGOCIO.nombre,
  url: `${SITE_URL}/`,
  inLanguage: 'es-CL',
  publisher: { '@id': ID_GIMNASIO },
})

export const grafo = (nodos = []) => ({
  '@context': 'https://schema.org',
  '@graph': [gimnasio(), sitio(), ...nodos],
})

// [{ nombre, ruta }] -> BreadcrumbList. El último elemento es la página actual.
export const migas = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.nombre,
    item: absoluta(item.ruta),
  })),
})

export const paginaPreguntas = (preguntas) => ({
  '@type': 'FAQPage',
  mainEntity: preguntas.map(({ pregunta, respuesta }) => ({
    '@type': 'Question',
    name: pregunta,
    acceptedAnswer: { '@type': 'Answer', text: respuesta },
  })),
})

const oferta = (clave) => {
  const { nombre, monto, sesiones, jornada, detalle } = PLANES[clave]
  return {
    '@type': 'Offer',
    name: nombre,
    price: String(monto),
    priceCurrency: 'CLP',
    description: `${textoSesiones(sesiones)}${jornada ? `, jornada ${jornada}` : ''}. ${detalle}`,
    url: absoluta('/valores'),
  }
}

export const clase = (c) => {
  const horario = esDeMuestra(c.slug) ? [] : horarioDe(c.slug)
  return {
    '@type': 'Service',
    '@id': idClase(c),
    name: c.nombre,
    description: c.intro,
    url: absoluta(`/clases/${c.slug}`),
    serviceType: 'Entrenamiento físico',
    provider: { '@id': ID_GIMNASIO },
    areaServed: { '@type': 'City', name: 'Santiago' },
    offers: c.planes.map(oferta),
    ...(horario.length && {
      hoursAvailable: horario.flatMap(({ dia, horas }) => horas.map((h) => ({
        '@type': 'OpeningHoursSpecification', dayOfWeek: dia.schema, opens: h, closes: termino(h),
      }))),
    }),
  }
}

export const listaClases = () => ({
  '@type': 'ItemList',
  name: `Clases de ${NEGOCIO.nombre}`,
  itemListElement: clases.map((c, i) => ({
    '@type': 'ListItem', position: i + 1, name: c.nombre, url: absoluta(`/clases/${c.slug}`),
  })),
})

export const catalogoPrecios = () => ({
  '@type': 'OfferCatalog',
  name: `Valores ${NEGOCIO.nombre}`,
  itemListElement: Object.keys(PLANES).map(oferta),
})

export const persona = (p) => ({
  '@type': 'Person',
  '@id': `${absoluta(`/equipo/${p.slug}`)}#persona`,
  name: p.nombre,
  jobTitle: p.cargo,
  url: absoluta(`/equipo/${p.slug}`),
  image: absoluta(p.imagen),
  worksFor: { '@id': ID_GIMNASIO },
  alumniOf: p.universidades.map((u) => ({ '@type': 'CollegeOrUniversity', name: u })),
  hasCredential: p.formacion.map((f) => ({ '@type': 'EducationalOccupationalCredential', name: f })),
  knowsAbout: p.areas,
})
