import { Link } from 'react-router'
import { COACH_POR_DEFINIR, equipo } from '../data/equipo.js'

const TarjetaCoach = ({ coach, nivel }) => {
  const Titulo = `h${nivel}`
  return (
    <article className="coach">
      <img src={coach.imagen} alt={`${coach.nombre}, coach de TransformaFit`} width={400} height={400} loading="lazy" />
      <div>
        <Titulo><Link to={`/equipo/${coach.slug}`} className="enlace-tarjeta">{coach.nombre}</Link></Titulo>
        <p className="coach__cargo">{coach.cargo}</p>
        <p>{coach.resumen}</p>
      </div>
    </article>
  )
}

export const GrillaEquipo = ({ nivel = 3 }) => {
  const Titulo = `h${nivel}`
  return (
    <ul className="grilla grilla--equipo">
      {equipo.map((c) => <li key={c.slug}><TarjetaCoach coach={c} nivel={nivel} /></li>)}
      {COACH_POR_DEFINIR && (
        <li>
          <div className="coach coach--pendiente">
            <div className="coach__silueta" aria-hidden="true">?</div>
            <div>
              <Titulo>{COACH_POR_DEFINIR.nombre}</Titulo>
              <p>{COACH_POR_DEFINIR.texto}</p>
            </div>
          </div>
        </li>
      )}
    </ul>
  )
}
