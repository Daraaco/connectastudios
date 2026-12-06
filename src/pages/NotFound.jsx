import { Link } from 'react-router-dom'
import { Reveal } from '@/components/motion/Reveal'
import { Magnetic } from '@/components/motion/Magnetic'
import AttractButton from '@/components/kokonutui/attract-button'
import { useLanguage, useT } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

export default function NotFound() {
  const { lang } = useLanguage()
  const t = useT()
  const m = meta('notFound', lang)

  return (
    <section className="mx-auto flex min-h-svh max-w-container-max flex-col justify-center px-margin-mobile py-40 md:px-margin-desktop">
      {/* Una 404 nunca debe indexarse. */}
      <Seo title={m.title} description={m.description} noindex />

      <Reveal>
        <p className="font-display text-7xl leading-none text-accent/30 md:text-8xl">
          404
        </p>
        <h1 className="mt-8 max-w-2xl font-display text-headline-lg tracking-tight text-balance">
          {t('Esta página no existe.', 'This page does not exist.')}
        </h1>
        <p className="mt-6 max-w-lg font-body-lg text-body-lg text-outline text-pretty">
          {t(
            'El enlace puede estar roto o la página se movió. Desde el inicio puedes llegar a todo lo demás.',
            'The link may be broken or the page may have moved. From the home page you can reach everything else.',
          )}
        </p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Magnetic strength={0.2}>
            <AttractButton to="/">
              {t('Volver al inicio', 'Back to home')}
            </AttractButton>
          </Magnetic>
          <Link
            to="/proyectos"
            className="inline-flex min-w-52 items-center justify-center border border-outline/25 px-10 py-4 font-label-caps text-label-caps uppercase tracking-[0.18em] text-on-surface transition-all duration-500 ease-luxe hover:border-accent/70 hover:text-accent"
          >
            {t('Ver proyectos', 'See projects')}
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
