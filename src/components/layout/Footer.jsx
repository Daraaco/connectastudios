import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { STUDIO, SERVICES } from '@/data/content'
import { CITIES } from '@/data/ciudades'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { openCookieSettings } from '@/lib/cookieSettings'
import { useLanguage, useT, pick } from '@/i18n/language'

const NAV = [
  { label: { es: 'Inicio', en: 'Home' }, to: '/' },
  { label: { es: 'Servicios', en: 'Services' }, to: '/servicios' },
  { label: { es: 'Proyectos', en: 'Projects' }, to: '/proyectos' },
  { label: { es: 'Proceso', en: 'Process' }, to: '/proceso' },
  { label: { es: 'Estudio', en: 'Studio' }, to: '/estudio' },
  { label: { es: 'Contacto', en: 'Contact' }, to: '/contacto' },
]

export function Footer() {
  const { lang } = useLanguage()
  const t = useT()

  return (
    <footer className="border-t border-surface-variant bg-surface-container-low">
      <Reveal className="mx-auto max-w-container-max px-margin-mobile py-20 md:px-margin-desktop md:py-24">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
          {/*
            4 + 2 + 2 + 2 + 2 = 12. Al añadir la columna de ciudades, la marca
            cede una columna: con 5 la fila sumaba 14 y la última columna caía
            a un segundo renglón.
          */}
          <div className="md:col-span-4">
            <p className="font-headline-md text-base font-bold tracking-[0.28em] text-secondary-fixed-dim">
              CONNECTASTUDIO
            </p>
            <p className="mt-5 max-w-xs font-body-md text-[0.95rem] leading-relaxed text-outline">
              {t(
                'Estudio de diseño, desarrollo web, chatbots y marketing digital.',
                'A design, web development, chatbot and digital marketing studio.',
              )}{' '}
              {t('Desde', 'Since')} {STUDIO.founded} {t('en', 'in')}{' '}
              {pick(STUDIO.city, lang)}.
            </p>
            <a
              href={`mailto:${STUDIO.email}`}
              className="group mt-8 inline-flex items-center gap-2 font-headline-md text-lg text-on-surface transition-colors duration-300 hover:text-accent"
            >
              {STUDIO.email}
              <ArrowUpRight
                size={16}
                className="text-accent transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <nav aria-label={t('Navegación', 'Navigation')} className="md:col-span-2">
            <h2 className="mb-5 font-label-caps text-label-caps uppercase text-on-surface">
              {t('Navegación', 'Navigation')}
            </h2>
            <ul className="flex flex-col gap-1.5">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-1.5 font-label-caps text-label-sm text-outline transition-colors duration-300 hover:text-accent"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="mb-5 font-label-caps text-label-caps uppercase text-on-surface">
              {t('Servicios', 'Services')}
            </h2>
            <ul className="flex flex-col gap-1.5">
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/servicios#${service.slug}`}
                    className="inline-block py-1.5 font-label-caps text-label-sm text-outline transition-colors duration-300 hover:text-accent"
                  >
                    {pick(service.title, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/*
            Enlaces a las páginas locales. Van en el pie —presente en todas las
            rutas— porque una página que no recibe ningún enlace interno apenas
            se rastrea, por muy bien escrita que esté.
          */}
          <div className="md:col-span-2">
            <h2 className="mb-5 font-label-caps text-label-caps uppercase text-on-surface">
              {t('Dónde atendemos', 'Where we work')}
            </h2>
            <ul className="flex flex-col gap-1.5">
              {CITIES.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    to={`/${entry.slug}`}
                    className="inline-block py-1.5 font-label-caps text-label-sm text-outline transition-colors duration-300 hover:text-accent"
                  >
                    {entry.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="mb-5 font-label-caps text-label-caps uppercase text-on-surface">
              {t('Redes', 'Social')}
            </h2>
            <SocialLinks variant="inline" className="flex-col gap-0" />
          </div>
        </div>
      </Reveal>

      <div className="border-t border-surface-variant/40">
        <div className="mx-auto flex max-w-container-max flex-col gap-5 px-margin-mobile pt-7 pb-24 md:px-margin-desktop">
          <nav
            aria-label={t('Legal', 'Legal')}
            className="flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            <Link
              to="/privacidad"
              className="py-1.5 font-label-caps text-label-sm text-outline/60 transition-colors duration-300 hover:text-accent"
            >
              {t('Aviso de privacidad', 'Privacy notice')}
            </Link>
            <Link
              to="/cookies"
              className="py-1.5 font-label-caps text-label-sm text-outline/60 transition-colors duration-300 hover:text-accent"
            >
              {t('Política de cookies', 'Cookie policy')}
            </Link>
            <Link
              to="/aviso-legal"
              className="py-1.5 font-label-caps text-label-sm text-outline/60 transition-colors duration-300 hover:text-accent"
            >
              {t('Aviso legal', 'Legal notice')}
            </Link>
            {/*
              Vuelve a abrir el aviso para cambiar la decisión guardada. Es un
              <button> y no un enlace porque no navega a ninguna parte.
            */}
            <button
              type="button"
              onClick={openCookieSettings}
              className="py-1.5 font-label-caps text-label-sm text-outline/60 transition-colors duration-300 hover:text-accent"
            >
              {t('Configurar cookies', 'Cookie settings')}
            </button>
          </nav>

          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p className="font-label-caps text-label-sm text-outline/50">
              © {new Date().getFullYear()} {STUDIO.name}.{' '}
              {t('Todos los derechos reservados.', 'All rights reserved.')}
            </p>
            <p className="font-label-caps text-label-sm text-outline/50">
              {pick(STUDIO.address, lang)}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
