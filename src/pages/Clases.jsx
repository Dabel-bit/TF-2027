import { Link, useParams } from 'react-router'
import fotoCrossfit from '../assets/img/grupo-crossfit.webp'
import { Seo } from '../components/Seo.jsx'
import { AccionesAgenda, CabeceraPagina, Cierre, GrillaPlanes, ListaPreguntas, TarjetaClase } from '../components/Comunes.jsx'
import { HorarioClase, HorarioSemanal } from '../components/HorarioSemanal.jsx'
import { clases, buscarClase } from '../data/clases.js'
import { listaClases, migas, paginaPreguntas, clase as esquemaClase } from '../seo/esquemas.js'
import { NoEncontrada } from './NoEncontrada.jsx'

const MIGAS_CLASES = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Clases', ruta: '/clases' }]

export const Clases = () => (
  <>
    <Seo
      titulo="Clases de entrenamiento funcional en Providencia"
      descripcion="Entrenamiento funcional por nivel, para mujeres, personas trans y disidencias, senior +70, crossfit inicial y asesorías en Providencia, Santiago. Revisa el horario semanal."
      ruta="/clases"
      jsonLd={[listaClases(), migas(MIGAS_CLASES)]}
    />
    <CabeceraPagina items={MIGAS_CLASES} titulo="Clases">
      <p className="bajada">Elige según tu nivel, tu comunidad o tu objetivo. En todas entrenas a tu ritmo.</p>
      <ul className="grilla grilla--clases">
        {clases.map((c) => <li key={c.slug}><TarjetaClase clase={c} nivel={2} /></li>)}
      </ul>
    </CabeceraPagina>
    <section className="seccion" id="horario">
      <div className="contenedor">
        <h2>Horario semanal</h2>
        <p className="bajada">Los horarios pueden cambiar cada mes. Confirma tu cupo antes de venir.</p>
        <HorarioSemanal />
      </div>
    </section>
    <Cierre titulo="¿No sabes cuál elegir?" texto="Cuéntanos si has entrenado antes y qué buscas. Te ayudamos a encontrar tu grupo." />
  </>
)

export const Clase = () => {
  const { slug } = useParams()
  const c = buscarClase(slug)
  if (!c) return <NoEncontrada />

  const ruta = `/clases/${c.slug}`
  const items = [...MIGAS_CLASES, { nombre: c.nombreCorto, ruta }]

  return (
    <article>
      <Seo titulo={c.titulo} descripcion={c.descripcion} ruta={ruta} jsonLd={[esquemaClase(c), migas(items), paginaPreguntas(c.faq)]} />
      <CabeceraPagina items={items} titulo={c.nombre}>
        <p className="tarjeta__nivel">Nivel: {c.nivel}</p>
        <p className="bajada">{c.intro}</p>
        <AccionesAgenda clase={c} />
      </CabeceraPagina>

      <div className="contenedor contenedor--angosto cuerpo">
        <section>
          <h2>¿Es para ti?</h2>
          <ul className="lista">{c.paraQuien.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section>
          <h2>Cómo se entrena</h2>
          {c.comoEs.map((t) => <p key={t}>{t}</p>)}
          {c.slug === 'crossfit-inicial' && (
            <img src={fotoCrossfit} alt="Grupo de crossfit inicial de TransformaFit después de una clase" width={900} height={1142} loading="lazy" className="foto foto--media" />
          )}
        </section>
        <section>
          <h2>Horario</h2>
          <HorarioClase slug={c.slug} />
        </section>
        <section>
          <h2>Valores</h2>
          <GrillaPlanes claves={c.planes} />
          <p><Link to="/valores">Ver todos los valores</Link></p>
        </section>
        <section>
          <h2>Preguntas frecuentes</h2>
          <ListaPreguntas preguntas={c.faq} />
        </section>
      </div>
      <Cierre texto="Escríbenos, coordinamos tu primer día y te esperamos." clase={c} />
    </article>
  )
}
