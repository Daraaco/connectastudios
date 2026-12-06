import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Section } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { CountUp } from '@/components/motion/CountUp'
import { ParallaxImage } from '@/components/motion/Parallax'
import { Magnetic } from '@/components/motion/Magnetic'
import AttractButton from '@/components/kokonutui/attract-button'
import { PROJECTS } from '@/data/content'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo } from '@/seo/Seo'

export default function ProyectoDetalle() {
  const { slug } = useParams()
  const { lang } = useLanguage()
  const t = useT()
  const index = PROJECTS.findIndex((p) => p.slug === slug)

  // Unknown slug: send the visitor to the index rather than rendering a blank.
  if (index === -1) return <Navigate to="/proyectos" replace />

  const project = PROJECTS[index]
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  /*
    Metadatos propios de cada caso: se arman con el nombre y el resumen del
    proyecto, no desde meta.js, porque son tantos como proyectos haya y deben
    seguir siendo correctos al añadir uno nuevo sin tocar nada más.
    La imagen del proyecto es además la que aparece al compartir el enlace.
  */
  const seoTitle = `${project.name} · ${pick(project.category, lang)}`
  const seoDescription = pick(project.excerpt, lang)

  return (
    <>
      <Seo
        title={seoTitle}
        description={seoDescription}
        image={project.image}
      />

      <header className="mx-auto max-w-container-max px-margin-mobile pt-36 md:px-margin-desktop md:pt-44">
        <Reveal>
          <Link
            to="/proyectos"
            className="group inline-flex items-center gap-2 font-label-caps text-label-caps uppercase text-outline transition-colors hover:text-accent"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-500 ease-luxe group-hover:-translate-x-1"
            />
            {t('Todos los proyectos', 'All projects')}
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-10 font-label-caps text-label-caps uppercase text-accent">
            {pick(project.category, lang)}
          </p>
        </Reveal>

        {/*
          `hyphens-auto` + a break fallback: project names like "Timepieces" are
          single long words that overflow at 390px in the display size.
        */}
        <WordReveal
          as="h1"
          text={project.name}
          className="mt-5 max-w-4xl font-display text-display leading-[1.05] tracking-tight text-balance hyphens-auto wrap-break-word"
        />

        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl font-body-lg text-body-lg text-outline text-pretty">
            {pick(project.excerpt, lang)}
          </p>
        </Reveal>

        <Reveal delay={0.28}>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/6 pt-10 md:grid-cols-4">
            <div>
              <dt className="font-label-caps text-label-caps uppercase text-outline/60">
                {t('Cliente', 'Client')}
              </dt>
              <dd className="mt-2 font-body-md text-[0.97rem] text-on-surface">
                {project.client}
              </dd>
            </div>
            <div>
              <dt className="font-label-caps text-label-caps uppercase text-outline/60">
                {t('Año', 'Year')}
              </dt>
              <dd className="mt-2 font-body-md text-[0.97rem] text-on-surface">
                {project.year}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="font-label-caps text-label-caps uppercase text-outline/60">
                {t('Servicios', 'Services')}
              </dt>
              <dd className="mt-2 font-body-md text-[0.97rem] text-on-surface">
                {pick(project.services, lang).join(' · ')}
              </dd>
            </div>
          </dl>
        </Reveal>

        {project.url && (
          <Reveal delay={0.34}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2.5 border-b border-accent/30 pb-1.5 font-label-caps text-label-caps uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:border-accent"
            >
              {t('Visitar el sitio', 'Visit the site')}
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        )}
      </header>

      {/* Hero image */}
      <div className="mx-auto mt-16 max-w-container-max px-margin-mobile md:mt-20 md:px-margin-desktop">
        <Reveal>
          <ParallaxImage
            src={project.image}
            alt={pick(project.alt, lang)}
            distance={34}
            className="aspect-video border border-surface-variant"
            imgClassName="opacity-85"
            // Es la imagen grande del caso: entra casi en la primera pantalla.
            priority
          />
        </Reveal>
      </div>

      {/* Challenge / solution */}
      <Section divider={false}>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="font-label-caps text-label-caps uppercase text-accent">
              {t('El reto', 'The challenge')}
            </h2>
            <p className="mt-6 font-body-lg text-[1.08rem] leading-relaxed text-outline text-pretty">
              {pick(project.challenge, lang)}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 className="font-label-caps text-label-caps uppercase text-accent">
              {t('La solución', 'The solution')}
            </h2>
            <p className="mt-6 font-body-lg text-[1.08rem] leading-relaxed text-outline text-pretty">
              {pick(project.solution, lang)}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Results — solo si el proyecto tiene metricas publicables. */}
      {project.results.length > 0 && (
      <Section className="bg-surface-container-lowest/70">
        <Reveal>
          <h2 className="font-headline-lg text-headline-lg tracking-tight">
            {t('Resultados', 'Results')}
          </h2>
        </Reveal>
        <RevealGroup
          className="mt-14 grid grid-cols-1 gap-px border border-surface-variant bg-surface-variant sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.12}
        >
          {project.results.map((result) => (
            <RevealItem
              key={result.label}
              className="bg-surface-container-lowest/70 px-8 py-14 text-center"
            >
              <p className="font-display text-5xl leading-none text-accent sm:text-6xl">
                <CountUp to={result.metric} suffix={result.suffix} />
              </p>
              <p className="mt-5 font-label-caps text-label-caps uppercase tracking-[0.16em] text-on-surface-variant">
                {result.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
      )}

      {/* Next project */}
      <Section>
        <Reveal>
          <Link
            to={`/proyectos/${next.slug}`}
            className="group flex flex-col justify-between gap-8 border border-surface-variant p-10 transition-colors duration-500 ease-luxe hover:border-accent/40 md:flex-row md:items-center md:p-14"
          >
            <div>
              <p className="font-label-caps text-label-caps uppercase text-outline">
                {t('Siguiente proyecto', 'Next project')}
              </p>
              <h2 className="mt-4 font-headline-lg text-3xl tracking-tight transition-colors duration-300 group-hover:text-accent md:text-4xl">
                {next.name}
              </h2>
              <p className="mt-3 font-label-caps text-label-sm uppercase tracking-[0.12em] text-outline">
                {pick(next.category, lang)}
              </p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-accent/30 text-accent transition-all duration-500 ease-luxe group-hover:bg-accent-solid group-hover:text-on-accent">
              <ArrowRight size={19} />
            </span>
          </Link>
        </Reveal>

        <Reveal delay={0.12} className="mt-16 text-center">
          <p className="font-body-lg text-body-lg text-outline">
            {t('¿Quieres algo así para tu marca?', 'Want something like this for your brand?')}
          </p>
          <div className="mt-8 flex justify-center">
            <Magnetic strength={0.2}>
              <AttractButton to="/contacto">
                {t('Hablemos', "Let's talk")}
              </AttractButton>
            </Magnetic>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
