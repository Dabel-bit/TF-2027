import { useParams } from 'react-router'
import { Seo } from '../components/Seo.jsx'
import { CabeceraPagina, Cierre } from '../components/Comunes.jsx'
import { GrillaEquipo } from '../components/TarjetaCoach.jsx'
import { buscarCoach } from '../data/equipo.js'
import { NEGOCIO } from '../data/negocio.js'
import { migas, persona } from '../seo/esquemas.js'
import { NoEncontrada } from './NoEncontrada.jsx'

const MIGAS_EQUIPO = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Equipo', ruta: '/equipo' }]

export const Equipo = () => (
  <>
    <Seo
      titulo="Equipo de coaches en Providencia"
      descripcion="Conoce a quienes guían los entrenamientos de TransformaFit, home gym inclusivo en Providencia, Santiago. Agustín Fritz, profesor de Educación Física y Salud UC."
      ruta="/equipo"
      jsonLd={[migas(MIGAS_EQUIPO)]}
    />
    <CabeceraPagina items={MIGAS_EQUIPO} titulo="Equipo">
      <p className="bajada">Un equipo pequeño, para que quien te entrena te conozca de verdad.</p>
    </CabeceraPagina>
    <div className="contenedor cuerpo"><GrillaEquipo nivel={2} /></div>
    <Cierre titulo="Ven a conocernos" texto="Escríbenos y coordinamos tu primera clase." />
  </>
)

export const Coach = () => {
  const { slug } = useParams()
  const p = buscarCoach(slug)
  if (!p) return <NoEncontrada />

  const ruta = `/equipo/${p.slug}`
  const items = [...MIGAS_EQUIPO, { nombre: p.nombre, ruta }]

  return (
    <article>
      <Seo
        titulo={`${p.nombre}, coach en Providencia`}
        descripcion={`${p.nombre}, coach de ${NEGOCIO.nombre}. ${p.formacion[0]} ${p.areas.join(', ')}.`}
        ruta={ruta}
        tipo="profile"
        imagen={{ url: p.imagen, alt: p.nombre }}
        jsonLd={[persona(p), migas(items)]}
      />
      <CabeceraPagina items={items} titulo={p.nombre}>
        <div className="perfil">
          <img src={p.imagen} alt={`${p.nombre}, coach de TransformaFit`} width={400} height={400} />
          <div>
            <p className="tarjeta__nivel">{p.cargo}</p>
            <p className="bajada">{p.resumen}</p>
          </div>
        </div>
      </CabeceraPagina>
      <div className="contenedor contenedor--angosto cuerpo">
        <section>
          <h2>Formación</h2>
          <ul className="lista">{p.formacion.map((f) => <li key={f}>{f}</li>)}</ul>
        </section>
        <section>
          <h2>Áreas de trabajo</h2>
          <ul className="etiquetas">{p.areas.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>
      </div>
      <Cierre titulo={`Entrena con ${p.nombre.split(' ')[0]}`} texto="Escríbenos y te contamos en qué horarios hay cupos." />
    </article>
  )
}
