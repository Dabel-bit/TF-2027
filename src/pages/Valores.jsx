import { Link } from 'react-router'
import { Seo } from '../components/Seo.jsx'
import { CabeceraPagina, Cierre, EnlaceExterno, GrillaPlanes } from '../components/Comunes.jsx'
import { NEGOCIO } from '../data/negocio.js'
import { PLANES, VIGENCIA_GRUPALES, clavesDe, desde, pesos } from '../data/planes.js'
import { catalogoPrecios, migas } from '../seo/esquemas.js'

const ITEMS = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Valores', ruta: '/valores' }]

export const Valores = () => (
  <>
    <Seo
      titulo="Valores y packs de clases en Providencia"
      descripcion={`Clase suelta ${pesos(PLANES.claseSuelta.monto)}, packs grupales desde ${pesos(PLANES.pack4.monto)} y asesorías semipersonalizadas desde ${pesos(desde(clavesDe('semi')))}. Gimnasio TransformaFit, Providencia, Santiago.`}
      ruta="/valores"
      jsonLd={[catalogoPrecios(), migas(ITEMS)]}
    />
    <CabeceraPagina items={ITEMS} titulo="Valores">
      <p className="bajada">Elige cuántas veces quieres entrenar. Tu plan dura 30 días desde tu primer entrenamiento agendado.</p>
      <div className="acciones">
        <EnlaceExterno href={NEGOCIO.reservasOnline} className="boton boton--principal">Contratar en GymHub</EnlaceExterno>
      </div>
    </CabeceraPagina>
    <div className="contenedor cuerpo">
      <section>
        <h2>Clases grupales</h2>
        <p>Para entrenamiento funcional en todos sus niveles y crossfit inicial. Valores vigentes hasta el {VIGENCIA_GRUPALES}.</p>
        <GrillaPlanes claves={clavesDe('grupal')} />
      </section>
      <section>
        <h2>Asesoría semipersonalizada</h2>
        <p>
          Los packs AM se usan en la mañana, los PM en la tarde y los Sin Límites en ambas jornadas.{' '}
          <Link to="/clases/asesoria-semipersonalizada">Conoce la asesoría</Link>
        </p>
        <GrillaPlanes claves={clavesDe('semi')} />
      </section>
      <section>
        <h2>Asesoría offline</h2>
        <p>Entrena por tu cuenta con una planificación. <Link to="/clases/asesoria-offline">Conoce la asesoría offline</Link></p>
        <GrillaPlanes claves={clavesDe('offline')} />
      </section>
      <section>
        <h2>Cómo inscribirte</h2>
        <ul className="lista">
          <li>Las inscripciones van del día 27 del mes anterior al día 3 del mes en que quieres entrenar.</li>
          <li>Fuera de ese plazo también puedes inscribirte, según los horarios y cupos disponibles.</li>
          <li>Si faltas a una clase, puedes reagendarla dentro de los 30 días de tu plan.</li>
        </ul>
      </section>
    </div>
    <Cierre titulo="¿Con qué plan partes?" texto="Cuéntanos cuántas veces a la semana puedes venir y te ayudamos a elegir." />
  </>
)
