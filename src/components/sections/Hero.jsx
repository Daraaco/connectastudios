import { Fragment, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
// anime.js is imported *only* here. It is used for exactly one effect — the
// accent SVG stroke that draws itself once on load — so it stays out of every
// other section's bundle graph and off the global scope.
import { animate, svg } from 'animejs'
import { Link } from 'react-router-dom'
import AttractButton from '@/components/kokonutui/attract-button'
import { Magnetic } from '@/components/motion/Magnetic'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useT } from '@/i18n/language'

const EASE = [0.2, 0.8, 0.2, 1]

/*
  El titular se anima palabra por palabra, así que se guarda troceado. La
  palabra marcada con `accent` es la que lleva el subrayado dibujado con
  anime.js, y en ambos idiomas es la última.
*/
const HEADLINE = {
  es: [
    { text: 'Páginas' },
    { text: 'web' },
    { text: 'y' },
    { text: 'chatbots' },
    { text: 'de' },
    { text: 'WhatsApp' },
    { text: 'que' },
    { text: 'te' },
    { text: 'traen' },
    { text: 'clientes.', accent: true },
  ],
  en: [
    { text: 'Websites' },
    { text: 'and' },
    { text: 'WhatsApp' },
    { text: 'chatbots' },
    { text: 'that' },
    { text: 'bring' },
    { text: 'you' },
    { text: 'clients.', accent: true },
  ],
}

export function Hero() {
  const lineRef = useRef(null)
  const glowRef = useRef(null)
  const prefersReduced = usePrefersReducedMotion()
  const t = useT()
  const headline = t(HEADLINE.es, HEADLINE.en)

  useEffect(() => {
    const paths = [lineRef.current, glowRef.current].filter(Boolean)
    if (paths.length === 0) return

    if (prefersReduced) {
      // Render the finished stroke with no animation.
      for (const path of paths) {
        path.style.strokeDasharray = 'none'
        path.style.strokeDashoffset = '0'
      }
      return
    }

    // anime.js v4: createDrawable exposes the `draw` property ('0 1' = fully
    // drawn) which animates stroke-dasharray/offset — no layout, GPU-friendly.
    // El halo se dibuja un poco antes que el trazo nítido, de modo que la luz
    // parece ir por delante de la línea en vez de encenderse a la vez.
    const animations = paths.map((path, index) =>
      animate(svg.createDrawable(path), {
        draw: '0 1',
        ease: 'inOutQuad',
        duration: 1700,
        delay: 820 - index * 120,
      }),
    )

    return () => {
      for (const animation of animations) animation.revert()
    }
  }, [prefersReduced])

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.085, delayChildren: 0.12 } },
  }

  const word = {
    hidden: { opacity: 0, y: '0.55em' },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  }

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-margin-mobile pt-28 pb-20 md:px-margin-desktop md:pt-32 md:pb-stack-lg"
    >
      {/*
        Velo oscuro sobre el fondo global (el shader Scanner vive en
        RootLayout). Antes aquí había dos degradados que sumaban luz; ahora que
        hay un patrón animado detrás, esta capa resta: oscurece la zona del
        titular para que el texto conserve contraste sobre el patron.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(120% 85% at 25% 45%, rgba(11,10,18,0.94) 0%, rgba(11,10,18,0.6) 45%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-container-max">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-8 flex items-center gap-3 font-label-caps text-label-caps uppercase text-accent"
        >
          <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
          {t(
            'Estudio digital en Saltillo y en remoto',
            'Digital studio in Saltillo and remote',
          )}
        </motion.p>

        <h1 className="max-w-216 font-display text-display leading-[1.04] tracking-tight text-balance">
          <motion.span
            variants={prefersReduced ? undefined : container}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            className="inline"
          >
            {headline.map((item, index) => (
              // El espacio va FUERA del inline-block: dentro se colapsa al
              // maquetar y las palabras salen pegadas. Como hermano del span
              // es un nodo de texto real, así que separa las cajas y además
              // deja que la línea pueda romper ahí.
              <Fragment key={`${item.text}-${index}`}>
                <motion.span
                  variants={prefersReduced ? undefined : word}
                  // inline-block is required for transform to apply per word.
                  className="inline-block will-change-transform"
                >
                  {item.accent ? (
                    <span className="relative text-accent">
                      {item.text}
                      {/*
                      The one anime.js effect on the page: a hand-drawn accent
                      underline beneath the accent word.
                    */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 340 18"
                        fill="none"
                        preserveAspectRatio="none"
                        className="absolute -bottom-2 left-0 h-[0.42em] w-full overflow-visible"
                      >
                        <defs>
                          <linearGradient
                            id="hero-underline"
                            x1='0'
                            y1='0'
                            x2='340'
                            y2='0'
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#7C5CFF" />
                            <stop offset="0.55" stopColor="#9D8CFF" />
                            <stop offset="1" stopColor="#E879F9" />
                          </linearGradient>
                        </defs>
                        {/*
                        Trazo de rebose: el mismo path, mas grueso y difuminado,
                        aporta el halo sin necesidad de un filtro SVG (que en
                        moviles obliga a rasterizar en cada frame).
                      */}
                        <path
                          ref={glowRef}
                          d="M2 12.5C58 5.5 120 3 174 4.5C228 6 288 9.5 338 6"
                          stroke="url(#hero-underline)"
                          strokeWidth="7"
                          strokeLinecap="round"
                          opacity="0.28"
                          className="blur-[3px]"
                        />
                        <path
                          ref={lineRef}
                          d="M2 12.5C58 5.5 120 3 174 4.5C228 6 288 9.5 338 6"
                          stroke="url(#hero-underline)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  ) : (
                    item.text
                  )}
                </motion.span>
                {index < headline.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </motion.span>
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
          className="mt-stack-md max-w-xl font-body-lg text-body-lg text-outline text-pretty"
        >
          {t(
            'También hacemos tiendas en línea, apps y realidad virtual. Cuéntanos qué necesitas y te respondemos en menos de 24 horas hábiles.',
            'We also build online stores, apps and virtual reality. Tell us what you need and we will reply within 24 working hours.',
          )}
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 md:mt-12"
        >
          <Magnetic strength={0.2}>
            <AttractButton to="/contacto">
              {t('Cuéntanos tu idea', 'Tell us your idea')}
            </AttractButton>
          </Magnetic>
          <Link
            to="/proyectos"
            className="group inline-flex min-w-52 items-center justify-center gap-3 border border-outline/25 px-10 py-4 font-label-caps text-label-caps uppercase tracking-[0.18em] text-on-surface transition-all duration-500 ease-luxe hover:border-accent/70 hover:text-accent"
          >
            {t('Ver nuestro trabajo', 'See our work')}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-500 ease-luxe group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
