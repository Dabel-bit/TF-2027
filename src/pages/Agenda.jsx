import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Seo } from '../components/Seo.jsx'
import { CabeceraPagina, EnlaceExterno } from '../components/Comunes.jsx'
import { HorarioClase } from '../components/HorarioSemanal.jsx'
import { NEGOCIO, enlaceWhatsapp } from '../data/negocio.js'
import { clases, buscarClase } from '../data/clases.js'
import { migas } from '../seo/esquemas.js'

const ITEMS = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Agenda tu clase', ruta: '/agenda' }]

// Los packs y las clases sueltas se contratan en GymHub (NEGOCIO.reservasOnline). Pide el
// teléfono antes de mostrar los planes, así que no se puede enlazar a uno en particular.
export const Agenda = () => {
  const [parametros] = useSearchParams()
  const [slug, setSlug] = useState(clases[0].slug)
  const pedida = parametros.get('clase')

  // Después de hidratar: el HTML prerenderizado no conoce ?clase=.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (buscarClase(pedida)) setSlug(pedida)
  }, [pedida])

  return (
    <>
      <Seo
        titulo="Agenda tu clase"
        descripcion="Contrata tu pack o clase suelta en línea y reserva tu horario en TransformaFit, gimnasio inclusivo en Providencia. Funcional, crossfit inicial y asesorías."
        ruta="/agenda"
        jsonLd={[migas(ITEMS)]}
      />
      <CabeceraPagina items={ITEMS} titulo="Agenda tu clase">
        <p className="bajada">Contrata tu pack o clase suelta y reserva tu horario en línea, en GymHub, nuestra plataforma de reservas.</p>
        <ol className="lista">
          <li>Entra con tu número de teléfono.</li>
          <li>Elige tu pack o clase suelta.</li>
          <li>Reserva el horario que más te acomode.</li>
        </ol>
        <div className="acciones">
          <EnlaceExterno href={NEGOCIO.reservasOnline} className="boton boton--principal">Reservar en GymHub</EnlaceExterno>
        </div>
      </CabeceraPagina>
      <div className="contenedor contenedor--angosto cuerpo">
        <section>
          <h2>¿Dudas antes de reservar?</h2>
          <p>Revisa el horario de cada clase y escríbenos si no sabes cuál elegir.</p>
          <div className="agenda">
            <div className="campo">
              <label htmlFor="agenda-clase">¿Qué quieres entrenar?</label>
              <select id="agenda-clase" value={slug} onChange={(e) => setSlug(e.target.value)}>
                {clases.map((c) => <option key={c.slug} value={c.slug}>{c.nombre}</option>)}
              </select>
            </div>
            <div aria-live="polite">
              <h3>Horario</h3>
              <HorarioClase slug={slug} />
            </div>
            <EnlaceExterno
              href={enlaceWhatsapp(`Hola, tengo una duda antes de reservar: ${buscarClase(slug).nombre}.`)}
              className="boton boton--secundario"
            >
              Preguntar por WhatsApp
            </EnlaceExterno>
          </div>
          <p>
            También respondemos en Instagram, en <EnlaceExterno href={NEGOCIO.instagram}>{NEGOCIO.instagramUsuario}</EnlaceExterno>.
          </p>
        </section>
      </div>
    </>
  )
}
