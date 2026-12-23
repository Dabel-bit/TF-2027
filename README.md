# TransformaFit: sitio web

Sitio de https://transformafit.cl. React 19 + React Router 8 sobre Vite 8, con cada página
prerenderizada como HTML estático (contenido, metadatos y JSON-LD visibles sin JavaScript).

El contenido parte de `tf-definitions.md` y el diseño sigue `DESIGN.md`.

## Requisitos

- Node.js **26.13.0**, definido en `.nvmrc`: `nvm install && nvm use`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias (versiones exactas; ver `.npmrc`) |
| `npm run dev` | Servidor de desarrollo en https://localhost:5173 |
| `npm run build` | Build + prerender + `sitemap.xml` + `llms.txt` + verificación |
| `npm run preview` | Sirve `dist/` en https://localhost:4173 con los encabezados de seguridad de producción |
| `npm run lint` | ESLint |
| `npm run infra:politica` | Genera `infra/response-headers-policy.json` para CloudFront |
| `BUCKET=<bucket> npm run deploy:s3` | Build y publicación en S3 (`DRYRUN=1` para simular) |

El navegador pedirá aceptar el certificado autofirmado de `localhost` la primera vez.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Nombre, dirección, teléfono, WhatsApp, Instagram | `src/data/negocio.js` |
| Valores y packs | `src/data/planes.js` |
| Horario semanal | `src/data/horario.js` |
| Clases (textos, nivel, planes, preguntas) | `src/data/clases.js` |
| Coaches | `src/data/equipo.js` (fotos en `src/assets/img/`) |
| Preguntas frecuentes | `src/data/preguntas.js` |
| Colores y tipografías | `src/styles/base.css` |
| CSP y encabezados de seguridad | `seguridad/politica.js` |

Las páginas, el sitemap, `llms.txt` y los datos estructurados se generan a partir de estos
archivos, así que un precio o un horario se cambia en un solo lugar.

La CSP bloquea cualquier servicio externo (analítica, Adobe Fonts, agenda en línea) que no esté
autorizado en `seguridad/politica.js`.

## Pendientes del negocio

- [ ] Valores 2027: los de clases grupales vencen el 31-12-2026 (`planes.js`).
- [ ] Confirmar el horario: viene de una publicación de septiembre de 2026 (`horario.js`). El de senior +70 es de muestra (`DE_MUESTRA`).
- [ ] Segunda persona del equipo (`equipo.js`).
- [ ] Enlace a la app de reservas (`reservasOnline` en `negocio.js`) y correo de contacto.
- [ ] Autorización de quienes aparecen en las fotos, tomadas de Instagram.
- [ ] Archivo original del logo, idealmente SVG: el actual se extrajo de una imagen de Instagram.
- [ ] Adobe Fonts para Abolition; mientras tanto se usa Big Shoulders Display 800.
- [ ] Ficha en Google Business Profile, con los mismos datos de `negocio.js`.

## Seguridad

- Solo HTTPS, en local y en producción. Pasos en `docs/seguridad-https.md`.
- CSP estricta sin scripts ni estilos inline, como encabezado (CloudFront) y como `<meta>` (build).
- `npm run build` falla si alguna página trae scripts o estilos inline, recursos `http://`,
  JSON-LD inválido o le falta título, H1, descripción o canonical (`scripts/verificar-build.mjs`).
- El mapa de Google se carga solo si la persona lo pide.
