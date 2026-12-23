import { Link } from 'react-router'
import fotoPortada from '../assets/img/grupo-comunidad.webp'
import fotoDesafio from '../assets/img/pesa-rusa.webp'
import fotoGrupo from '../assets/img/grupo-gimnasio.webp'
import { Seo } from '../components/Seo.jsx'
import { AccionesAgenda, Cierre, GrillaPlanes, ListaPreguntas, TarjetaClase } from '../components/Comunes.jsx'
import { GrillaEquipo } from '../components/TarjetaCoach.jsx'
import { NEGOCIO, direccionCompleta } from '../data/negocio.js'
import { clases } from '../data/clases.js'
import { clavesDe, desde, pesos } from '../data/planes.js'
import { todasLasPreguntas } from '../data/preguntas.js'

const PILARES = [
  { titulo: 'Vienes como eres', texto: 'Respetamos tu nombre, tus pronombres y tu historia. Aquí no tienes que dar explicaciones para entrenar.' },
  { titulo: 'Aprendes de verdad', texto: 'Primero la técnica, después la carga. Entiendes qué haces y por qué, y progresas con base.' },
  { titulo: 'Entrenas en comunidad', texto: 'Grupos cercanos que celebran cada avance. Nadie comenta tu cuerpo; se comenta tu esfuerzo.' },
]

const PREGUNTAS_DESTACADAS = [
  '¿Necesito experiencia o estar en forma para entrenar?',
  '¿TransformaFit es un espacio seguro para personas trans y LGBTIAQ+?',
  '¿Cuánto cuestan las clases?',
  '¿Cómo agendo una clase?',
]

export const Inicio = () => (
  <>
    <Seo
      titulo="TransformaFit | Gimnasio inclusivo en Providencia"
      descripcion={`Home gym en Providencia, cerca del Metro Parque Bustamante. Entrenamiento funcional y crossfit inicial para adultos, mujeres, personas trans y disidencias. Desde ${pesos(desde(clavesDe('grupal')))}.`}
      ruta="/"
    />

    <section className="portada oscuro">
      <div className="contenedor portada__texto">
        <p className="antetitulo">Home gym en {NEGOCIO.direccion.comuna}, {NEGOCIO.direccion.ciudad}</p>
        <h1>Entrena fuerte. <em>Entrena en comunidad.</em></h1>
        <p className="portada__bajada">
          Entrenamiento funcional, crossfit inicial y asesorías en un espacio seguro para adultos, mujeres,
          personas trans y disidencias LGBTIAQ+.
        </p>
        <AccionesAgenda />
      </div>
      <img
        src={fotoPortada}
        alt="Grupo de personas sonríe después de entrenar en TransformaFit"
        width={900} height={1220} fetchPriority="high" className="portada__foto"
      />
    </section>

    <section className="seccion" aria-labelledby="titulo-espacio">
      <div className="contenedor">
        <h2 id="titulo-espacio">Un espacio para quienes no calzaban en el gimnasio</h2>
        <div className="partido">
          <img src={fotoGrupo} alt="Grupo de personas reunido en la sala de entrenamiento de TransformaFit" width={764} height={622} loading="lazy" className="foto" />
          <ul className="pilares">
            {PILARES.map((p) => <li key={p.titulo}><h3>{p.titulo}</h3><p>{p.texto}</p></li>)}
          </ul>
        </div>
      </div>
    </section>

    <section className="seccion seccion--grafito oscuro" aria-labelledby="titulo-clases">
      <div className="contenedor">
        <h2 id="titulo-clases">Encuentra tu clase</h2>
        <p className="bajada">Ocho formas de entrenar, por nivel y por comunidad. ¿Dudas entre dos? Escríbenos y te orientamos.</p>
        <ul className="grilla grilla--clases">
          {clases.map((c) => <li key={c.slug}><TarjetaClase clase={c} /></li>)}
        </ul>
        <p><Link to="/clases">Ver las clases y el horario semanal</Link></p>
      </div>
    </section>

    <section className="seccion" aria-labelledby="titulo-valores">
      <div className="contenedor">
        <h2 id="titulo-valores">Valores de clases grupales</h2>
        <GrillaPlanes claves={clavesDe('grupal')} />
        <p>
          También hay asesorías semipersonalizadas desde {pesos(desde(clavesDe('semi')))}.{' '}
          <Link to="/valores">Ver todos los valores</Link>
        </p>
      </div>
    </section>

    <section className="franja oscuro" aria-labelledby="titulo-tecnica">
      <img src={fotoDesafio} alt="Coach de TransformaFit con una rodilla y un antebrazo en el suelo, sosteniendo una pesa rusa en alto" width={1100} height={1149} loading="lazy" />
      <div className="franja__texto">
        <h2 id="titulo-tecnica">El desafío es tuyo. El apoyo es de todo el grupo.</h2>
        <p>Cada entrenamiento se ajusta a tu nivel. Tú pones el esfuerzo; nosotros, la técnica, la progresión y el ánimo.</p>
      </div>
    </section>

    <section className="seccion" aria-labelledby="titulo-equipo">
      <div className="contenedor">
        <h2 id="titulo-equipo">Quienes te acompañan</h2>
        <GrillaEquipo />
      </div>
    </section>

    <section className="seccion seccion--pegada" aria-labelledby="titulo-preguntas">
      <div className="contenedor contenedor--angosto">
        <h2 id="titulo-preguntas">Preguntas frecuentes</h2>
        <ListaPreguntas preguntas={todasLasPreguntas.filter((p) => PREGUNTAS_DESTACADAS.includes(p.pregunta))} />
        <p><Link to="/preguntas-frecuentes">Ver todas las preguntas frecuentes</Link></p>
      </div>
    </section>

    <Cierre texto={`Estamos en ${direccionCompleta()}, cerca del ${NEGOCIO.metro}.`} />
  </>
)
