import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgress } from '@/components/motion/PageTransition'
import Scanner from '@/components/motion/Scanner'
import { CookieNotice } from '@/components/layout/CookieNotice'
import { useLanguage, useT } from '@/i18n/language'
import { WhatsappIcon } from '@/components/icons/BrandIcons'
import { whatsappUrl } from '@/data/content'
import { StructuredData } from '@/seo/StructuredData'

/**
 * Resets scroll on route change, but honours in-page hash links so
 * `/servicios#seo` still jumps to the right block.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export function RootLayout() {
  const t = useT()
  const { lang } = useLanguage()

  return (
    <>
      {/* Ficha schema.org del estudio: se monta una vez para todo el sitio. */}
      <StructuredData />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-accent-solid focus:px-4 focus:py-2 focus:font-label-caps focus:text-label-caps focus:uppercase focus:text-on-accent"
      >
        {t('Saltar al contenido', 'Skip to content')}
      </a>

      {/*
        Fondo global. `fixed` en vez de `absolute` para que el patrón quede
        anclado al viewport y no se arrastre con el scroll — así un solo canvas
        del tamaño de la pantalla sirve para páginas de cualquier alto.
        Paleta de marca: violeta y magenta sobre negro violaceo, con el tono
        mas claro reservado para la cresta del barrido.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        {/*
          Props del componente de React Bits, ajustadas en tres frentes:
           - Paleta: del violeta/rosa del demo al violeta -> magenta de marca,
             con el tono oscuro (#2A1D5C) como valle para que el patron se
             funda con el fondo en vez de recortarse contra el.
           - Encuadre: el demo usa un bloque de 600px de alto, donde scale=1.5
             deja ver una sola banda. A pantalla completa eso dejaba el centro
             vacio, asi que se baja la escala para que entren varias bandas y
             se sube el brillo para compensar.
           - Profundidad: mas vignette y mas colorSpread separan las crestas
             del fondo y dan sensacion de malla en perspectiva, mas cercana al
             lenguaje visual de VR/AR que el barrido plano original.
        */}
        <Scanner
          color1="#4C2FA8"
          color2="#9D8CFF"
          color3="#F5D0FE"
          speed={0.42}
          sweepSpeed={0.2}
          sweepWidth={1.45}
          sweepFalloff={4.5}
          scale={0.3}
          frequency={1.7}
          ripple={0.3}
          bandDensity={13}
          lineSharpness={4.6}
          glow={0.3}
          scanDirection="diagonal"
          colorSpread={0.85}
          brightness={1.85}
          contrast={1.2}
          softness={1.5}
          vignette={0.5}
          scanline={true}
          grain={true}
          grainIntensity={0.045}
          // El velo radial del Hero (ver Hero.jsx) oscurece la zona del titular,
          // asi que la opacidad puede subir sin comprometer el contraste del texto.
          opacity={0.7}
          mouseInteraction={true}
          mouseRadius={0.55}
          mouseStrength={0.45}
        />
      </div>

      {/*
        Velo de legibilidad. Va por encima del shader (-z-10) y por debajo del
        contenido, de modo que el patron sigue viendose pero deja de competir
        con el texto en las secciones largas.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-[9] bg-background/45"
      />

      <ScrollManager />
      <ScrollProgress />
      <Navbar />

      <main id="main">
        <Outlet />
      </main>

      <Footer />

      {/* z-80: queda por debajo del aviso de cookies (z-90) para no tapar sus botones. */}
      <a
        href={whatsappUrl(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Contáctame por WhatsApp', 'Contact me on WhatsApp')}
        className="fixed right-4 bottom-4 z-80 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent-solid px-5 font-label-caps text-label-caps uppercase tracking-[0.14em] text-on-accent shadow-lg transition-[filter] duration-300 hover:brightness-110 md:right-7 md:bottom-7"
      >
        <WhatsappIcon size={20} />
        {t('Contáctame', 'Contact me')}
      </a>

      <CookieNotice />
    </>
  )
}
