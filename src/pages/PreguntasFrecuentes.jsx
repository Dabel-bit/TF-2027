import { Seo } from '../components/Seo.jsx'
import { CabeceraPagina, Cierre, ListaPreguntas } from '../components/Comunes.jsx'
import { categoriasPreguntas, todasLasPreguntas } from '../data/preguntas.js'
import { migas, paginaPreguntas } from '../seo/esquemas.js'

const ITEMS = [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Preguntas frecuentes', ruta: '/preguntas-frecuentes' }]

export const PreguntasFrecuentes = () => (
  <>
    <Seo
      titulo="Preguntas frecuentes sobre las clases"
      descripcion="Experiencia previa, valores, inscripciones, clases perdidas, espacio seguro y cómo agendar en TransformaFit, gimnasio inclusivo en Providencia."
      ruta="/preguntas-frecuentes"
      jsonLd={[paginaPreguntas(todasLasPreguntas), migas(ITEMS)]}
    />
    <CabeceraPagina items={ITEMS} titulo="Preguntas frecuentes" />
    <div className="contenedor contenedor--angosto cuerpo">
      {categoriasPreguntas.map((c) => (
        <section key={c.titulo}>
          <h2>{c.titulo}</h2>
          <ListaPreguntas preguntas={c.preguntas} />
        </section>
      ))}
    </div>
    <Cierre titulo="¿Tienes otra pregunta?" texto="Escríbenos. Ninguna pregunta está de más, menos la primera vez." />
  </>
)
