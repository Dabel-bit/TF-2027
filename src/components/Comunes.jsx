// Piezas pequeñas que se repiten en varias páginas.
import { Link } from 'react-router'
import { enlaceWhatsapp } from '../data/negocio.js'
import { esDeMuestra, horarioResumido } from '../data/horario.js'
import { PLANES, pesos, textoSesiones } from '../data/planes.js'

// Enlaces externos: siempre en pestaña nueva y sin filtrar la página de origen.
export const EnlaceExterno = ({ href, children, className }) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    {children}
    <span className="solo-lectores"> (se abre en una pestaña nueva)</span>
  </a>
)

// Migas de pan visibles. items: [{ nombre, ruta }]; el último es la página actual.
export const Migas = ({ items }) => (
  <nav aria-label="Ruta de navegación" className="migas">
    <ol>
      {items.map((item, i) => (
        <li key={item.ruta}>
          {i < items.length - 1
            ? <Link to={item.ruta}>{item.nombre}</Link>
            : <span aria-current="page">{item.nombre}</span>}
        </li>
      ))}
    </ol>
  </nav>
)

// Un solo botón principal por sección (DESIGN.md, sección 5). `clase` preselecciona en /agenda.
export const AccionesAgenda = ({ clase }) => (
  <div className="acciones">
    <Link to={clase ? `/agenda?clase=${clase.slug}` : '/agenda'} className="boton boton--principal">Agenda tu clase</Link>
    <EnlaceExterno
      href={enlaceWhatsapp(clase ? `Hola, quiero información sobre ${clase.nombre}` : undefined)}
      className="boton boton--secundario"
    >
      Escríbenos por WhatsApp
    </EnlaceExterno>
  </div>
)

// Cabecera oscura de las páginas interiores.
export const CabeceraPagina = ({ items, titulo, children }) => (
  <header className="cabecera oscuro">
    <div className="contenedor">
      <Migas items={items} />
      <h1>{titulo}</h1>
      {children}
    </div>
  </header>
)

// Llamado a la acción con el que cierran las páginas.
export const Cierre = ({ titulo = 'Tu próxima clase te espera', texto, clase }) => (
  <section className="cierre oscuro">
    <div className="contenedor">
      <h2>{titulo}</h2>
      <p>{texto}</p>
      <AccionesAgenda clase={clase} />
    </div>
  </section>
)

export const TarjetaPlan = ({ clave, nivel = 3 }) => {
  const { nombre, monto, sesiones, jornada, etiqueta, detalle } = PLANES[clave]
  const Titulo = `h${nivel}`
  return (
    <div className={`plan${etiqueta ? ' plan--destacado' : ''}`}>
      {etiqueta && <p className="plan__etiqueta">{etiqueta}</p>}
      <Titulo>{nombre}</Titulo>
      <p className="plan__precio">{pesos(monto)}</p>
      <p className="plan__sesiones">{textoSesiones(sesiones)}{jornada && ` · ${jornada}`}</p>
      <p>{detalle}</p>
    </div>
  )
}

export const GrillaPlanes = ({ claves, nivel }) => (
  <ul className="grilla grilla--planes">
    {claves.map((clave) => <li key={clave}><TarjetaPlan clave={clave} nivel={nivel} /></li>)}
  </ul>
)

export const TarjetaClase = ({ clase, nivel = 3 }) => {
  const Titulo = `h${nivel}`
  const horario = horarioResumido(clase.slug)
  return (
    <article className="tarjeta">
      <p className="tarjeta__nivel">{clase.nivel}</p>
      <Titulo><Link to={`/clases/${clase.slug}`} className="enlace-tarjeta">{clase.nombre}</Link></Titulo>
      <p>{clase.resumen}</p>
      <p className="tarjeta__horario">
        {horario.length ? horario.map((linea) => <span key={linea}>{linea}</span>) : 'Horario a coordinar'}
        {esDeMuestra(clase.slug) && <span>Por confirmar</span>}
      </p>
    </article>
  )
}

// Preguntas frecuentes con <details>: funcionan sin JavaScript y con teclado.
export const ListaPreguntas = ({ preguntas, nivel = 3 }) => {
  const Titulo = `h${nivel}`
  return (
    <div className="preguntas">
      {preguntas.map(({ pregunta, respuesta, enlace }) => (
        <details key={pregunta}>
          <summary><Titulo>{pregunta}</Titulo></summary>
          <p>
            {respuesta}
            {enlace && <> <Link to={enlace}>Más información</Link></>}
          </p>
        </details>
      ))}
    </div>
  )
}
