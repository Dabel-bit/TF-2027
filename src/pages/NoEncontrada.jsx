import { Link } from 'react-router'
import { Seo } from '../components/Seo.jsx'
import { clases } from '../data/clases.js'

// Se publica como dist/404.html; CloudFront la entrega con código 404 (docs/seguridad-https.md).
export const NoEncontrada = () => (
  <>
    <Seo
      titulo="Página no encontrada"
      descripcion="La página que buscas no existe o cambió de dirección."
      ruta="/404"
      noIndex
    />
    <div className="contenedor contenedor--angosto cuerpo">
      <h1>No encontramos esta página</h1>
      <p className="bajada">Puede que la dirección haya cambiado. Prueba por aquí:</p>
      <ul className="lista">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/agenda">Agenda tu clase</Link></li>
        {clases.map((c) => <li key={c.slug}><Link to={`/clases/${c.slug}`}>{c.nombre}</Link></li>)}
      </ul>
    </div>
  </>
)
