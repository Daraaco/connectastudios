import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHero, Section } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { ParallaxImage } from '@/components/motion/Parallax'
import { Magnetic } from '@/components/motion/Magnetic'
import AttractButton from '@/components/kokonutui/attract-button'
import { PROJECTS } from '@/data/content'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

export default function Proyectos() {
  const { lang } = useLanguage()
  const t = useT()
  const m = meta('proyectos', lang)

  return (
    <>
      <Seo
        title={m.title}
        description={m.description}
      />

      <PageHero
        eyebrow={t('Portafolio', 'Portfolio')}
        title={t(
          'Cada proyecto, una historia distinta.',
          'Every project, a different story.',
        )}
        accentWords={t(['distinta.'], ['story.'])}
        description={t(
          'No mostramos todo lo que hemos hecho, sino lo que mejor explica cómo trabajamos. En cada caso te contamos con qué llegó el cliente, qué construimos juntos y cómo quedó.',
          'We do not show everything we have done, but the work that best explains how we work. In each case we tell you what the client came with, what we built together and how it turned out.',
        )}
      />

      <Section divider={false} className="pt-0 md:pt-0">
        <RevealGroup className="flex flex-col gap-20 md:gap-28" stagger={0.1}>
          {PROJECTS.map((project, index) => (
            <RevealItem key={project.slug}>
              <Link
                to={`/proyectos/${project.slug}`}
                className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                {/* Alternate image side on desktop for editorial rhythm. */}
                <div
                  className={
                    index % 2 === 0
                      ? 'lg:col-span-7'
                      : 'lg:col-span-7 lg:order-2'
                  }
                >
                  <div className="relative overflow-hidden border border-surface-variant transition-colors duration-500 ease-luxe group-hover:border-accent/40">
                    <ParallaxImage
                      src={project.image}
                      alt={pick(project.alt, lang)}
                      distance={26}
                      className="aspect-4/3"
                      imgClassName="opacity-70 grayscale-[40%] transition-all duration-1000 ease-luxe group-hover:opacity-95 group-hover:grayscale-0"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-6 left-6 font-display text-4xl text-white/25"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div
                  className={
                    index % 2 === 0
                      ? 'lg:col-span-5'
                      : 'lg:col-span-5 lg:order-1'
                  }
                >
                  <p className="font-label-caps text-label-caps uppercase text-accent">
                    {pick(project.category, lang)}
                  </p>
                  <h2 className="mt-4 font-headline-lg text-3xl tracking-tight text-balance transition-colors duration-300 group-hover:text-accent md:text-4xl">
                    {project.name}
                  </h2>
                  <p className="mt-5 font-body-lg text-[1.05rem] leading-relaxed text-outline text-pretty">
                    {pick(project.excerpt, lang)}
                  </p>

                  <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                    <div>
                      <dt className="font-label-caps text-label-caps uppercase text-outline/60">
                        {t('Cliente', 'Client')}
                      </dt>
                      <dd className="mt-1.5 font-body-md text-[0.95rem] text-on-surface">
                        {project.client}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label-caps text-label-caps uppercase text-outline/60">
                        {t('Año', 'Year')}
                      </dt>
                      <dd className="mt-1.5 font-body-md text-[0.95rem] text-on-surface">
                        {project.year}
                      </dd>
                    </div>
                  </dl>

                  <span className="mt-9 inline-flex items-center gap-2 border-b border-accent/30 pb-1 font-label-caps text-label-caps uppercase text-accent transition-colors group-hover:border-accent">
                    {t('Ver caso de estudio', 'View case study')}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section>
        <Reveal className="flex flex-col items-start justify-between gap-10 border border-surface-variant p-10 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="font-headline-lg text-3xl tracking-tight text-balance md:text-4xl">
              {t('¿Tu proyecto es el siguiente?', 'Is your project next?')}
            </h2>
            <p className="mt-4 max-w-xl font-body-lg text-body-lg text-outline text-pretty">
              {t(
                'Escríbenos con el contexto y te contamos cómo lo abordaríamos.',
                'Write to us with the context and we will tell you how we would approach it.',
              )}
            </p>
          </div>
          <Magnetic strength={0.2}>
            <AttractButton to="/contacto">
              {t('Empezar proyecto', 'Start a project')}
            </AttractButton>
          </Magnetic>
        </Reveal>
      </Section>
    </>
  )
}
