import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Seo } from '../components/Seo.jsx'
import { CabeceraPagina, EnlaceExterno } from '../components/Comunes.jsx'
import { HorarioClase } from '../components/HorarioSemanal.jsx'
import { NEGOCIO, enlaceWhatsapp } from '../data/negocio.js'
import { clases, buscarClase } from '../data/clases.js'
import { PLANES, pesos, textoSesiones } from '../data/planes.js'
import { migas } from '../seo/esquemas.js'

const ITEMS = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Agenda tu clase', ruta: '/agenda' }]

// No hay servidor: la página arma un mensaje de WhatsApp y la persona lo revisa y lo envía.
// Nada de lo que elige se guarda.
const armarMensaje = (clase, plan) =>
  [
    `Hola, quiero agendar en TransformaFit: ${clase.nombre}.`,
    plan && `Plan: ${PLANES[plan].nombre} (${pesos(PLANES[plan].monto)}).`,
    '¿Qué cupos hay disponibles?',
  ].filter(Boolean).join('\n')

export const Agenda = () => {
  const [parametros] = useSearchParams()
  const [slug, setSlug] = useState(clases[0].slug)
  const [plan, setPlan] = useState('')
  const pedida = parametros.get('clase')

  // Después de hidratar: el HTML prerenderizado no conoce ?clase=.
  useEffect(() => {
    if (!buscarClase(pedida)) return
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSlug(pedida)
    setPlan('')
  }, [pedida])

  const clase = buscarClase(slug)

  return (
    <>
      <Seo
        titulo="Agenda tu clase"
        descripcion="Elige tu clase de entrenamiento funcional, crossfit inicial o asesoría en TransformaFit, Providencia, y coordina tu cupo por WhatsApp."
        ruta="/agenda"
        jsonLd={[migas(ITEMS)]}
      />
      <CabeceraPagina items={ITEMS} titulo="Agenda tu clase">
        <p className="bajada">Elige tu clase y te dejamos el mensaje listo. Lo envías por WhatsApp y coordinamos tu cupo.</p>
      </CabeceraPagina>
      <div className="contenedor contenedor--angosto cuerpo">
        <div className="agenda">
          <div className="campo">
            <label htmlFor="agenda-clase">¿Qué quieres entrenar?</label>
            <select id="agenda-clase" value={slug} onChange={(e) => { setSlug(e.target.value); setPlan('') }}>
              {clases.map((c) => <option key={c.slug} value={c.slug}>{c.nombre}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="agenda-plan">Plan</label>
            <select id="agenda-plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
              <option value="">Todavía no lo sé</option>
              {clase.planes.map((c) => (
                <option key={c} value={c}>{PLANES[c].nombre}: {pesos(PLANES[c].monto)}, {textoSesiones(PLANES[c].sesiones)}</option>
              ))}
            </select>
          </div>
          <div aria-live="polite">
            <h2>Horario</h2>
            <HorarioClase slug={slug} />
          </div>
          <EnlaceExterno href={enlaceWhatsapp(armarMensaje(clase, plan))} className="boton boton--principal">
            Enviar por WhatsApp
          </EnlaceExterno>
        </div>

        <section>
          <h2>Otras formas de agendar</h2>
          <ul className="lista">
            {NEGOCIO.reservasOnline && <li><EnlaceExterno href={NEGOCIO.reservasOnline}>Reserva en línea</EnlaceExterno></li>}
            <li>Mensaje directo en Instagram: <EnlaceExterno href={NEGOCIO.instagram}>{NEGOCIO.instagramUsuario}</EnlaceExterno></li>
            <li>Por teléfono: <a href={`tel:${NEGOCIO.telefono.replace(/\s/g, '')}`}>{NEGOCIO.telefono}</a></li>
          </ul>
        </section>
      </div>
    </>
  )
}
