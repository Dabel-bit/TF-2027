import { BrowserRouter, Routes, Route } from 'react-router'
import { Layout } from './components/Layout.jsx'
import { Inicio } from './pages/Inicio.jsx'
import { Clases, Clase } from './pages/Clases.jsx'
import { Equipo, Coach } from './pages/Equipo.jsx'
import { Valores } from './pages/Valores.jsx'
import { PreguntasFrecuentes } from './pages/PreguntasFrecuentes.jsx'
import { Ubicacion } from './pages/Ubicacion.jsx'
import { Contacto } from './pages/Contacto.jsx'
import { Agenda } from './pages/Agenda.jsx'
import { NoEncontrada } from './pages/NoEncontrada.jsx'
import { clases } from './data/clases.js'
import { equipo } from './data/equipo.js'

// Solo el subconjunto latino: cubre todo el español.
import '@fontsource/figtree/latin-400.css'
import '@fontsource/figtree/latin-500.css'
import '@fontsource/figtree/latin-700.css'
import '@fontsource/big-shoulders-display/latin-800'
import './styles/base.css'
import './styles/componentes.css'

// Ruta base del sitio sin barra final ('' en producción, '/TF-2027' en GitHub Pages).
export const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '')

// Rutas que se publican como HTML (prerender) y en sitemap.xml. '/404' se publica pero no se indexa.
export const RUTAS_PUBLICADAS = [
  '/',
  '/clases',
  ...clases.map((c) => `/clases/${c.slug}`),
  '/equipo',
  ...equipo.map((p) => `/equipo/${p.slug}`),
  '/valores',
  '/preguntas-frecuentes',
  '/ubicacion',
  '/contacto',
  '/agenda',
]

// Compartidas por el navegador (BrowserRouter, abajo) y el prerender (StaticRouter, en entry-server.jsx).
export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Inicio />} />
      <Route path="clases" element={<Clases />} />
      <Route path="clases/:slug" element={<Clase />} />
      <Route path="equipo" element={<Equipo />} />
      <Route path="equipo/:slug" element={<Coach />} />
      <Route path="valores" element={<Valores />} />
      <Route path="preguntas-frecuentes" element={<PreguntasFrecuentes />} />
      <Route path="ubicacion" element={<Ubicacion />} />
      <Route path="contacto" element={<Contacto />} />
      <Route path="agenda" element={<Agenda />} />
      <Route path="*" element={<NoEncontrada />} />
    </Route>
  </Routes>
)

export const App = () => (
  <BrowserRouter basename={BASENAME || '/'}>
    <AppRoutes />
  </BrowserRouter>
)
