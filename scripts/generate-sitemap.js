/*
  Genera public/sitemap.xml a partir de las rutas reales del sitio.

  Se ejecuta solo, antes del build (`npm run build`), para que añadir un
  proyecto a content.js baste para que aparezca en el sitemap. Un sitemap
  escrito a mano se queda obsoleto en cuanto alguien añade una página, y un
  sitemap que apunta a URLs que no existen resta credibilidad ante Google.

  Los slugs se leen con una expresión regular en lugar de importar content.js
  porque ese módulo importa iconos de lucide-react, y Node no sabe resolver el
  alias `@/` ni necesita cargar React para escribir un XML.
*/

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')

const SITE_URL = 'https://connectastudio.com'

/*
  `priority` es orientativo (Google lo ignora en gran medida), pero
  `changefreq` y el orden sí ayudan a que el rastreo empiece por lo importante.
  Las páginas legales y la 404 quedan fuera: llevan `noindex`, y anunciar en el
  sitemap una página que pides no indexar es una señal contradictoria.
*/
const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/servicios', changefreq: 'monthly', priority: '0.9' },
  { path: '/proyectos', changefreq: 'monthly', priority: '0.9' },
  // Páginas locales: son las que persiguen la búsqueda con intención
  // geográfica, así que entran con prioridad alta (ver src/data/ciudades.js).
  { path: '/agencia-diseno-web-saltillo', changefreq: 'monthly', priority: '0.9' },
  { path: '/agencia-diseno-web-monterrey', changefreq: 'monthly', priority: '0.9' },
  { path: '/proceso', changefreq: 'yearly', priority: '0.7' },
  { path: '/estudio', changefreq: 'yearly', priority: '0.7' },
  { path: '/contacto', changefreq: 'yearly', priority: '0.8' },
]

const content = readFileSync(resolve(root, 'src/data/content.js'), 'utf8')

/*
  content.js define primero SERVICES y después PROJECTS, y ambos usan `slug`.
  Se corta la cadena en la marca de sección para quedarse solo con los slugs de
  proyectos, que son los que tienen página propia (/proyectos/:slug).
  Los servicios no la tienen: viven como anclas dentro de /servicios.
*/
const projectsBlock = content.slice(content.indexOf('export const PROJECTS'))
const projectSlugs = [...projectsBlock.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])

if (projectSlugs.length === 0) {
  console.error('[sitemap] No se encontró ningún slug de proyecto. Revisa content.js.')
  process.exit(1)
}

const today = new Date().toISOString().slice(0, 10)

const urls = [
  ...STATIC_ROUTES,
  ...projectSlugs.map((slug) => ({
    path: `/proyectos/${slug}`,
    changefreq: 'yearly',
    priority: '0.8',
  })),
]

/*
  Cada URL declara sus dos idiomas con hreflang. Ambos apuntan a la misma
  dirección porque el sitio cambia de idioma sin cambiar de URL; así Google
  sabe que la página sirve tanto al público en español como al de inglés.
*/
const body = urls
  .map(({ path, changefreq, priority }) => {
    const loc = `${SITE_URL}${path === '/' ? '/' : path}`
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${loc}" />
    <xhtml:link rel="alternate" hreflang="en" href="${loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />
  </url>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`

writeFileSync(resolve(root, 'public/sitemap.xml'), xml, 'utf8')
console.log(`[sitemap] ${urls.length} URLs escritas en public/sitemap.xml`)
