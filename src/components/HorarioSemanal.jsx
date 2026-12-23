import { Link } from 'react-router'
import { DIAS, HORARIO, esDeMuestra, horarioDe, termino } from '../data/horario.js'
import { buscarClase } from '../data/clases.js'

// Horario completo, un bloque por día: en móvil se lee como lista y en escritorio como semana.
export const HorarioSemanal = () => (
  <ul className="semana">
    {DIAS.map((dia) => (
      <li key={dia.id} className="semana__dia">
        <h3>{dia.nombre}</h3>
        <ul>
          {HORARIO.filter((h) => h.dia === dia.id).map((h) => {
            const clase = buscarClase(h.clase)
            return (
              <li key={h.inicio}>
                <span className="semana__hora">{h.inicio} a {termino(h.inicio)}</span>
                <Link to={`/clases/${clase.slug}`}>{clase.nombreCorto}</Link>
                {esDeMuestra(clase.slug) && <span className="semana__nota">Por confirmar</span>}
              </li>
            )
          })}
        </ul>
      </li>
    ))}
  </ul>
)

export const HorarioClase = ({ slug }) => {
  const dias = horarioDe(slug)
  if (!dias.length) return <p>El horario de esta modalidad se coordina directamente. Escríbenos y te contamos los días disponibles.</p>
  return (
    <>
      <dl className="horario">
        {dias.map(({ dia, horas }) => (
          <div key={dia.id}>
            <dt>{dia.nombre}</dt>
            <dd>{horas.map((h) => `${h} a ${termino(h)}`).join(' · ')}</dd>
          </div>
        ))}
      </dl>
      {esDeMuestra(slug) && <p>Horario por confirmar. Escríbenos antes de venir.</p>}
    </>
  )
}
