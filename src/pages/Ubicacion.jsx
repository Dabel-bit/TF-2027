import { Seo } from '../components/Seo.jsx'
import { CabeceraPagina, Cierre } from '../components/Comunes.jsx'
import { MapaUbicacion } from '../components/MapaUbicacion.jsx'
import { NEGOCIO, direccionCompleta } from '../data/negocio.js'
import { migas } from '../seo/esquemas.js'

const ITEMS = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Ubicación', ruta: '/ubicacion' }]

export const Ubicacion = () => (
  <>
    <Seo
      titulo="Gimnasio cerca del Metro Parque Bustamante"
      descripcion={`TransformaFit está en ${direccionCompleta()}, cerca del ${NEGOCIO.metro}. Mira el mapa y cómo llegar.`}
      ruta="/ubicacion"
      jsonLd={[migas(ITEMS)]}
    />
    <CabeceraPagina items={ITEMS} titulo="Ubicación">
      <address className="bajada">{direccionCompleta()}, {NEGOCIO.direccion.region}.</address>
    </CabeceraPagina>
    <div className="contenedor contenedor--angosto cuerpo">
      <section>
        <h2>Cómo llegar</h2>
        <p>En metro, baja en la estación {NEGOCIO.metro.replace('Metro ', '')} y camina hasta Seminario 176.</p>
      </section>
      <section>
        <h2>Mapa</h2>
        <MapaUbicacion />
      </section>
    </div>
    <Cierre titulo="Nos vemos en Seminario 176" texto="Agenda antes de venir para asegurar tu cupo." />
  </>
)
