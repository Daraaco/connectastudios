import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useLanguage, useT } from '@/i18n/language'
import { LanguageToggle } from '@/components/layout/LanguageToggle'

/*
  Las rutas NO cambian de idioma: /servicios sigue siendo /servicios en inglés.
  Solo se traduce la etiqueta visible, para que un enlace compartido funcione
  igual sea cual sea el idioma en que se abrió.
*/
const LINKS = [
  { label: { es: 'Servicios', en: 'Services' }, to: '/servicios' },
  { label: { es: 'Proyectos', en: 'Projects' }, to: '/proyectos' },
  { label: { es: 'Proceso', en: 'Process' }, to: '/proceso' },
  { label: { es: 'Estudio', en: 'Studio' }, to: '/estudio' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const prefersReduced = usePrefersReducedMotion()
  const { lang } = useLanguage()
  const t = useT()
  const { scrollY } = useScroll()
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 24))

  // Close the mobile sheet whenever the route changes.
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Lock body scroll while the mobile menu covers the screen.
  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  return (
    <motion.header
      initial={prefersReduced ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
      className={cn(
        'fixed inset-x-0 top-0 z-90 transition-[background-color,backdrop-filter,border-color] duration-500 ease-luxe',
        scrolled || menuOpen
          ? 'border-b border-white/8 bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label={t('Principal', 'Main')}
        className={cn(
          'mx-auto flex max-w-container-max items-center justify-between',
          'px-margin-mobile md:px-margin-desktop',
          'transition-[padding] duration-500 ease-luxe',
          scrolled ? 'py-4' : 'py-6 md:py-7',
        )}
      >
        <Link
          to="/"
          className="font-headline-md text-base font-bold tracking-[0.28em] text-secondary-fixed-dim transition-colors duration-300 hover:text-on-surface"
        >
          CONNECTASTUDIO
        </Link>

        <div className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'group relative font-label-caps text-label-caps uppercase transition-colors duration-300',
                  isActive
                    ? 'text-accent'
                    : 'text-on-surface-variant hover:text-accent',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label[lang]}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-500 ease-luxe',
                      isActive ? 'w-full' : 'w-0 group-hover:w-full',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}

          <Link
            to="/contacto"
            className="border border-accent/35 px-6 py-2.5 font-label-caps text-label-caps uppercase text-accent transition-all duration-500 ease-luxe hover:bg-accent-solid hover:text-on-accent"
          >
            {t('Hablemos', "Let's talk")}
          </Link>

          <LanguageToggle />
        </div>

        <button
          type="button"
          aria-label={
            menuOpen ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="-mr-2.5 flex h-11 w-11 items-center justify-center text-on-surface lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="border-t border-white/8 lg:hidden"
        >
          <div className="flex flex-col px-margin-mobile py-6">
            {LINKS.map((link, index) => (
              <motion.div
                key={link.to}
                initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.05 + index * 0.06 }}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'block border-b border-white/6 py-4 font-headline-md text-xl transition-colors',
                      isActive ? 'text-accent' : 'text-on-surface',
                    )
                  }
                >
                  {link.label[lang]}
                </NavLink>
              </motion.div>
            ))}
            <Link
              to="/contacto"
              className="mt-6 border border-accent/35 px-6 py-3.5 text-center font-label-caps text-label-caps uppercase text-accent"
            >
              {t('Hablemos', "Let's talk")}
            </Link>

            <LanguageToggle variant="compact" className="mt-4" />
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
