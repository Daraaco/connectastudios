import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '@/i18n/language'

/*
  Metadatos por página.

  El sitio es una SPA: el `index.html` que sirve Hostinger es el mismo para
  todas las rutas, así que sin esto Google vería el mismo <title> y la misma
  descripción en las diez páginas, y las trataría como duplicados.

  Se hace con DOM directo en lugar de react-helmet para no añadir otra
  dependencia por algo que son cuatro llamadas a `setAttribute`. Googlebot
  ejecuta JavaScript y lee estas etiquetas después de la hidratación.

  Limitación conocida: los rastreadores de WhatsApp, Facebook o Twitter NO
  ejecutan JS, así que al compartir un enlace interno usan el Open Graph del
  index.html (el de la portada). Resolverlo requiere pre-renderizar el HTML de
  cada ruta en el build, que es el paso siguiente si algún día hace falta.
*/

export const SITE_URL = 'https://connectastudio.com'
const SITE_NAME = 'Connectastudio'
const DEFAULT_OG = `${SITE_URL}/img/og-connectastudio.jpg`

/** Crea la etiqueta si no existe y le fija el contenido. */
function setMeta(selector, attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href, extra = {}) {
  const selectorParts = [`link[rel="${rel}"]`]
  if (extra.hreflang) selectorParts.push(`[hreflang="${extra.hreflang}"]`)
  const selector = selectorParts.join('')

  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (extra.hreflang) el.setAttribute('hreflang', extra.hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Fija título, descripción, Open Graph y canonical de la página actual.
 *
 * @param {string}  title       Título propio de la página (sin el nombre del estudio).
 * @param {string}  description Resumen de 150-160 caracteres para el resultado de búsqueda.
 * @param {string}  [image]     Imagen absoluta para las tarjetas al compartir.
 * @param {boolean} [noindex]   Aparta la página del índice (páginas legales y 404).
 */
export function Seo({ title, description, image, noindex = false }) {
  const { pathname } = useLocation()
  const { lang } = useLanguage()

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
    /*
      La portada se declara con la barra final (`https://.../`) para que
      coincida exactamente con el canonical del index.html y con el <loc> del
      sitemap. Si aquí se dejara sin barra, Google vería dos formas distintas
      de la misma URL declarándose canónicas entre sí.
    */
    const url = pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`
    const ogImage = image ? `${SITE_URL}${image}` : DEFAULT_OG

    document.title = fullTitle

    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, follow' : 'index, follow',
    )

    // Open Graph — lo que usan WhatsApp, Facebook y LinkedIn.
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage)
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME)
    setMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'en' ? 'en_US' : 'es_MX',
    )

    // Twitter / X.
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage)

    // Canonical: la URL sin parámetros, para que las variantes con ?utm no
    // se indexen como páginas distintas.
    setLink('canonical', url)

    /*
      hreflang: ambos idiomas viven en la MISMA URL (el sitio cambia el texto
      sin cambiar de dirección), así que las tres etiquetas apuntan al mismo
      sitio. Le dice a Google que la página sirve a ambos públicos.
    */
    setLink('alternate', url, { hreflang: 'es' })
    setLink('alternate', url, { hreflang: 'en' })
    setLink('alternate', url, { hreflang: 'x-default' })
  }, [title, description, image, noindex, pathname, lang])

  return null
}
