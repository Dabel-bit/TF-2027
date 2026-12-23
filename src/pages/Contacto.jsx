import { Link } from 'react-router'
import { Seo } from '../components/Seo.jsx'
import { CabeceraPagina, Cierre, EnlaceExterno } from '../components/Comunes.jsx'
import { NEGOCIO, direccionCompleta, enlaceWhatsapp } from '../data/negocio.js'
import { migas } from '../seo/esquemas.js'

const ITEMS = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Contacto', ruta: '/contacto' }]

export const Contacto = () => (
  <>
    <Seo
      titulo="Contacto"
      descripcion={`Escribe a TransformaFit por WhatsApp al ${NEGOCIO.telefono} o por Instagram a ${NEGOCIO.instagramUsuario}. Gimnasio inclusivo en ${direccionCompleta()}.`}
      ruta="/contacto"
      jsonLd={[migas(ITEMS)]}
    />
    <CabeceraPagina items={ITEMS} titulo="Contacto">
      <p className="bajada">Pregunta lo que necesites antes de venir: niveles, horarios, valores o cómo es el espacio.</p>
    </CabeceraPagina>
    <div className="contenedor contenedor--angosto cuerpo">
      <dl className="contacto">
        <div>
          <dt>WhatsApp</dt>
          <dd><EnlaceExterno href={enlaceWhatsapp('Hola, tengo una pregunta sobre TransformaFit')}>{NEGOCIO.telefono}</EnlaceExterno></dd>
        </div>
        <div>
          <dt>Teléfono</dt>
          <dd><a href={`tel:${NEGOCIO.telefono.replace(/\s/g, '')}`}>{NEGOCIO.telefono}</a></dd>
        </div>
        <div>
          <dt>Instagram</dt>
          <dd><EnlaceExterno href={NEGOCIO.instagram}>{NEGOCIO.instagramUsuario}</EnlaceExterno></dd>
        </div>
        {NEGOCIO.correo && <div><dt>Correo</dt><dd><a href={`mailto:${NEGOCIO.correo}`}>{NEGOCIO.correo}</a></dd></div>}
        <div>
          <dt>Dirección</dt>
          <dd><Link to="/ubicacion">{direccionCompleta()}</Link></dd>
        </div>
      </dl>
    </div>
    <Cierre titulo="¿Ya sabes qué clase quieres?" texto="Contrata tu pack o clase suelta y reserva tu horario en línea." />
  </>
)
