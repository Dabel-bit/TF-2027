// Ficha única del negocio (NAP: nombre, dirección, teléfono).
// Debe ser IDÉNTICA a la de Google Business Profile, Instagram y directorios.
//
// Los campos vacíos ('' o []) no se muestran en el sitio ni en los datos estructurados.

export const SITE_URL = 'https://transformafit.cl'

export const NEGOCIO = {
  nombre: 'TransformaFit',
  nombreLargo: 'TransformaFit Gimnasio',
  descripcionCorta: 'Home gym en Providencia, Santiago. Un espacio seguro para adultos, mujeres, personas trans y disidencias LGBTIAQ+.',
  descripcion:
    'TransformaFit es un home gym en Providencia, Santiago, cerca del Metro Parque Bustamante. Es un espacio seguro para adultos, mujeres, personas trans y disidencias LGBTIAQ+, con clases grupales de entrenamiento funcional por nivel, crossfit inicial, entrenamiento senior +70 y asesorías semipersonalizadas y offline.',

  // Pendiente: correo de contacto.
  correo: '',
  telefono: '+56 9 5148 1879',
  // Solo dígitos, con código de país.
  whatsapp: '56951481879',

  direccion: {
    calle: 'Seminario 176',
    comuna: 'Providencia',
    ciudad: 'Santiago',
    region: 'Región Metropolitana',
    codigoPostal: '7501228',
    pais: 'CL',
  },
  metro: 'Metro Parque Bustamante (Línea 5)',
  // Búsquedas por dirección. Cuando exista la ficha en Google Business Profile, reemplazar
  // `mapa` por su enlace para compartir.
  mapa: 'https://www.google.com/maps/search/?api=1&query=Seminario%20176%2C%20Providencia%2C%20Santiago%2C%20Chile',
  mapaEmbed: 'https://www.google.com/maps?q=Seminario%20176%2C%20Providencia%2C%20Santiago%2C%20Chile&hl=es-419&z=16&output=embed',

  instagram: 'https://www.instagram.com/_transforma_.fit/',
  instagramUsuario: '@_transforma_.fit',

  // Enlace a la plataforma donde se contratan los planes (la app de packs-clases.jpeg).
  // Al completarlo aparece la opción "Reserva en línea" en /agenda. Pendiente.
  reservasOnline: '',
}

export const direccionCompleta = () => {
  const { calle, comuna, ciudad } = NEGOCIO.direccion
  return [calle, comuna, ciudad].join(', ')
}

export const enlaceWhatsapp = (texto = 'Hola, quiero agendar una clase en TransformaFit') =>
  `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`
