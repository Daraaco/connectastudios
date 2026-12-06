import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react'
import { Hero } from '@/components/sections/Hero'
import { Section, SectionHeading } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { CountUp } from '@/components/motion/CountUp'
import { Marquee } from '@/components/motion/Marquee'
import { Magnetic } from '@/components/motion/Magnetic'
import { CircularText } from '@/components/motion/CircularText'
import { ParallaxImage } from '@/components/motion/Parallax'
import SpotlightCards from '@/components/kokonutui/spotlight-cards'
import AttractButton from '@/components/kokonutui/attract-button'
import {
  SERVICES,
  PROJECTS,
  PROCESS,
  STACK,
  STATS,
  PACKAGES,
  whatsappUrl,
} from '@/data/content'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

const featured = PROJECTS.filter((p) => p.featured)

/*
  Los seis que se muestran en portada, elegidos por slug y no por `slice`, para
  que reordenar content.js no vuelva a dejar VR/AR fuera de la home.
*/
const HOME_SLUGS = [
  'desarrollo-web',
  'realidad-virtual',
  'realidad-aumentada',
  'chatbots-whatsapp',
  'aplicaciones',
  'identidad',
]

const HOME_SERVICES = HOME_SLUGS.map((slug) =>
  SERVICES.find((service) => service.slug === slug),
).filter(Boolean)

export default function Home() {
  const { lang } = useLanguage()
  const t = useT()
  const m = meta('home', lang)

  return (
    <>
      <Seo
        title={m.title}
        description={m.description}
      />

      <Hero />

      {/* Marquesina de disciplinas — un solo transform en bucle, tono "vivo". */}
      <div className="border-y border-white/6 py-7">
        <Marquee duration={38}>
          {STACK[lang].map((tech) => (
            <span
              key={tech}
              className="mx-8 font-headline-md text-lg font-semibold whitespace-nowrap text-secondary-fixed-dim/35"
            >
              {tech}
            </span>
          ))}
        </Marquee>
      </div>

      {/* Paquetes */}
      <Section id="paquetes" divider={false}>
        <SectionHeading
          eyebrow={t('Paquetes', 'Packages')}
          title={t('Elige por dónde empezar.', 'Choose where to start.')}
          accentWords={t(['empezar.'], ['start.'])}
          description={t(
            'Después de una primera charla te pasamos una propuesta con precio cerrado y fechas.',
            'After a first conversation we send you a proposal with a fixed price and dates.',
          )}
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-gutter lg:grid-cols-3" stagger={0.1}>
          {PACKAGES.map((pack) => (
            <RevealItem
              key={pack.id}
              className={`flex flex-col border bg-surface-container-low/80 p-8 md:p-10 ${
                pack.highlight ? 'border-accent/70' : 'border-surface-variant'
              }`}
            >
              {pack.highlight && (
                <p className="mb-4 font-label-caps text-label-caps uppercase text-accent">
                  {t('Recomendado', 'Recommended')}
                </p>
              )}
              <h3 className="font-headline-md text-2xl tracking-tight text-balance">
                {pick(pack.name, lang)}
              </h3>
              <p className="mt-3 font-body-md text-body-md text-outline text-pretty">
                {pick(pack.summary, lang)}
              </p>
              {(pack.price || pack.time) && (
                <p className="mt-5 font-headline-md text-xl text-accent">
                  {[pack.price, pack.time].filter(Boolean).map((v) => pick(v, lang)).join(' · ')}
                </p>
              )}
              <ul className="mt-7 mb-9 flex flex-col gap-3.5">
                {pick(pack.includes, lang).map((item) => (
                  <li key={item} className="flex gap-3 font-body-md text-[0.95rem] text-on-surface">
                    <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl(
                  lang,
                  t(
                    `Hola, me interesa el paquete «${pick(pack.name, lang)}».`,
                    `Hi, I am interested in the “${pick(pack.name, lang)}” package.`,
                  ),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto inline-flex min-h-12 items-center justify-center px-6 text-center font-label-caps text-label-caps uppercase tracking-[0.16em] transition-all duration-500 ease-luxe ${
                  pack.highlight
                    ? 'bg-accent-solid text-on-accent hover:brightness-110'
                    : 'border border-outline/25 text-on-surface hover:border-accent/70 hover:text-accent'
                }`}
              >
                {t('Cotizar por WhatsApp', 'Get a quote on WhatsApp')}
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Services teaser */}
      <Section id="servicios">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t('Servicios', 'Services')}
            title={t(
              'Muchas disciplinas, un mismo estándar.',
              'Many disciplines, one standard.',
            )}
            accentWords={t(['estándar.'], ['standard.'])}
            description={t(
              'Acompañamos el producto completo: la estrategia que lo justifica, el diseño que lo explica, el código que lo sostiene y, cuando el proyecto lo pide, la experiencia inmersiva que lo hace memorable.',
              'We support the whole product: the strategy behind it, the design that explains it, the code that holds it up and, when the project calls for it, the immersive experience that makes it memorable.',
            )}
          />
          <Reveal delay={0.2} className="shrink-0">
            <Link
              to="/servicios"
              className="group inline-flex items-center gap-2 border-b border-accent/30 pb-1 font-label-caps text-label-caps uppercase text-accent transition-colors hover:border-accent"
            >
              {t('Ver todos los servicios', 'See all services')}
              <ArrowRight
                size={14}
                className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 md:mt-20" stagger={0.12}>
          <SpotlightCards items={HOME_SERVICES} />
        </RevealGroup>
      </Section>

      {/* Featured work */}
      <Section id="proyectos">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t('Portafolio', 'Portfolio')}
            title={t('Trabajo seleccionado.', 'Selected work.')}
            accentWords={t(['seleccionado.'], ['work.'])}
            description={t(
              'Cuatro proyectos recientes. Cada uno partió de un problema de negocio concreto.',
              'Four recent projects. Each one started from a specific business problem.',
            )}
          />
          <Reveal delay={0.2} className="shrink-0">
            <Link
              to="/proyectos"
              className="group inline-flex items-center gap-2 border-b border-accent/30 pb-1 font-label-caps text-label-caps uppercase text-accent transition-colors hover:border-accent"
            >
              {t('Ver todos los proyectos', 'See all projects')}
              <ArrowRight
                size={14}
                className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <RevealGroup
          className="mt-16 grid grid-cols-1 gap-x-gutter gap-y-16 md:mt-20 md:grid-cols-2"
          stagger={0.1}
        >
          {featured.map((project, index) => (
            <RevealItem
              key={project.slug}
              className={index === 0 ? 'md:col-span-2' : undefined}
            >
              <Link to={`/proyectos/${project.slug}`} className="group block">
                <div className="relative overflow-hidden border border-surface-variant transition-colors duration-500 ease-luxe group-hover:border-accent/40">
                  <ParallaxImage
                    src={project.image}
                    alt={pick(project.alt, lang)}
                    distance={index === 0 ? 30 : 22}
                    className={index === 0 ? 'aspect-21/9' : 'aspect-4/3'}
                    imgClassName="opacity-70 grayscale-[35%] transition-all duration-1000 ease-luxe group-hover:opacity-95 group-hover:grayscale-0"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/25 to-transparent"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-7 md:p-9">
                    <div>
                      <p className="font-label-caps text-label-caps uppercase text-accent">
                        {pick(project.category, lang)}
                      </p>
                      <h3 className="mt-2.5 font-headline-md text-2xl tracking-tight md:text-3xl">
                        {project.name}
                      </h3>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent/30 text-accent transition-all duration-500 ease-luxe group-hover:bg-accent-solid group-hover:text-on-accent">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Process teaser */}
      <Section id="proceso" className="bg-surface-container-lowest/70">
        <SectionHeading
          eyebrow={t('Nuestra ruta', 'Our path')}
          title={t('Cómo damos vida a las ideas.', 'How we bring ideas to life.')}
          accentWords={t(['ideas.'], ['life.'])}
          description={t(
            'Cuatro fases, con entregables claros y acompañamiento en cada punto del camino.',
            'Four phases, with clear deliverables and support at every point along the way.',
          )}
        />

        <div className="relative mt-16 md:mt-20">
          <div
            aria-hidden="true"
            className="absolute top-7 left-0 hidden h-px w-full bg-linear-to-r from-surface-variant via-surface-variant to-transparent md:block"
          />
          <RevealGroup
            className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 md:gap-gutter"
            stagger={0.14}
          >
            {PROCESS.map((phase) => (
              <RevealItem key={phase.step} className="relative">
                <div className="mb-6 inline-block bg-surface-container-lowest pr-5 font-display text-5xl text-accent">
                  <CountUp to={phase.step} pad={2} duration={900} />
                </div>
                <h3 className="font-headline-md text-[1.3rem] tracking-tight">
                  {pick(phase.title, lang)}
                </h3>
                <p className="mt-2 font-label-caps text-label-sm text-accent/70">
                  {pick(phase.duration, lang)}
                </p>
                <p className="mt-3 font-body-md text-[0.95rem] leading-relaxed text-outline text-pretty">
                  {pick(phase.description, lang)}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mt-14">
            <Link
              to="/proceso"
              className="group inline-flex items-center gap-2 border-b border-accent/30 pb-1 font-label-caps text-label-caps uppercase text-accent transition-colors hover:border-accent"
            >
              {t('Conocer el proceso a fondo', 'Explore the process in depth')}
              <ArrowRight
                size={14}
                className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* Stats */}
      <Section>
        <RevealGroup
          className="grid grid-cols-2 gap-px border border-surface-variant bg-surface-variant lg:grid-cols-4"
          stagger={0.1}
        >
          {STATS.map((stat) => (
            <RevealItem
              key={stat.label.es}
              className="bg-surface-container-low/60 px-7 py-12 text-center"
            >
              <p className="font-display text-5xl leading-none text-accent sm:text-6xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-4 font-label-caps text-label-caps uppercase tracking-[0.18em] text-on-surface-variant">
                {pick(stat.label, lang)}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal className="relative overflow-hidden border border-surface-variant px-8 py-24 text-center sm:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              // Velo oscuro + un tenue halo violeta en el centro: apaga el
              // shader para que el anillo se lea, y a la vez enlaza visualmente
              // el aro con el boton en lugar de dejarlos como dos piezas sueltas.
              background:
                'radial-gradient(60% 90% at 50% 62%, rgba(124,92,255,0.13) 0%, transparent 60%), radial-gradient(75% 120% at 50% 50%, rgba(11,10,18,0.9) 0%, rgba(11,10,18,0.5) 55%, transparent 78%)',
            }}
          />
          <h2 className="mx-auto max-w-2xl font-display text-headline-lg tracking-tight text-balance">
            {t(
              '¿Listos para construir algo grande?',
              'Ready to build something great?',
            )}
          </h2>
          <p className="mx-auto mt-6 max-w-lg font-body-lg text-body-lg text-outline text-pretty">
            {t(
              'Cuéntanos qué tienes en mente. Respondemos en menos de 24 horas hábiles.',
              'Tell us what you have in mind. We reply within 24 working hours.',
            )}
          </p>
          {/*
            El botón vive dentro del anillo giratorio: llena el aire que antes
            quedaba vacío a los lados del CTA y refuerza el foco en el centro.
          */}
          <div className="mt-12 flex justify-center">
            <CircularText
              words={t(
                ['CONECTEMOS', 'HABLEMOS'],
                ['LET US CONNECT', "LET'S TALK"],
              )}
              diameter={360}
              duration={30}
              hoverSpeed={7}
              color="var(--color-accent)"
              font={{
                fontFamily: 'Space Grotesk',
                fontWeight: 600,
                fontSize: '12px',
                letterSpacing: '0.26em',
              }}
              className="max-w-full"
              style={{ minWidth: 0, width: 360, height: 360 }}
            >
              {/*
                Dos aros finos concentricos dan profundidad al centro y hacen de
                transicion entre el texto que gira y el boton, que antes quedaba
                pegado al anillo sin nada que los relacionase.
              */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 rounded-full border border-accent/14"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-14 rounded-full border border-accent/9"
              />
              <Magnetic strength={0.2}>
                <AttractButton to="/contacto" className="min-w-0 px-8">
                  {t('Empezar proyecto', 'Start a project')}
                </AttractButton>
              </Magnetic>
            </CircularText>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
