import { Link } from 'react-router'
import logo from '../assets/img/logo-hueso.webp'
import { NEGOCIO, direccionCompleta, enlaceWhatsapp } from '../data/negocio.js'
import { clases } from '../data/clases.js'
import { EnlaceExterno } from './Comunes.jsx'
import { MENU } from './Encabezado.jsx'

export const PiePagina = () => (
  <footer className="pie oscuro">
    <div className="contenedor pie__grilla">
      <section aria-label={NEGOCIO.nombre}>
        <img src={logo} alt={`Logo de ${NEGOCIO.nombre}`} width={900} height={543} loading="lazy" className="pie__logo" />
        <p>{NEGOCIO.descripcionCorta}</p>
        <address>
          <Link to="/ubicacion">{direccionCompleta()}</Link>
          <span>{NEGOCIO.metro}</span>
          <EnlaceExterno href={enlaceWhatsapp()}>WhatsApp {NEGOCIO.telefono}</EnlaceExterno>
          <EnlaceExterno href={NEGOCIO.instagram}>Instagram {NEGOCIO.instagramUsuario}</EnlaceExterno>
          {NEGOCIO.correo && <a href={`mailto:${NEGOCIO.correo}`}>{NEGOCIO.correo}</a>}
        </address>
      </section>

      <nav aria-labelledby="pie-clases">
        <h2 id="pie-clases">Clases</h2>
        <ul>
          {clases.map((c) => <li key={c.slug}><Link to={`/clases/${c.slug}`}>{c.nombreCorto}</Link></li>)}
        </ul>
      </nav>

      <nav aria-labelledby="pie-sitio">
        <h2 id="pie-sitio">El gimnasio</h2>
        <ul>
          {MENU.map(({ a, texto }) => <li key={a}><Link to={a}>{texto}</Link></li>)}
          <li><Link to="/agenda">Agenda tu clase</Link></li>
        </ul>
      </nav>
    </div>
    <p className="pie__legal contenedor">
      © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {NEGOCIO.nombre}
    </p>
  </footer>
)
