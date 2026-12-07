import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { PageHero, Section, SectionHeading } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Magnetic } from '@/components/motion/Magnetic'
import AttractButton from '@/components/kokonutui/attract-button'
import { SERVICES, FAQ } from '@/data/content'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

export default function Servicios() {
  const { lang } = useLanguage()
  const t = useT()
  const m = meta('servicios', lang)

  return (
    <>
      <Seo
        title={m.title}
        description={m.description}
      />

      <PageHero
        eyebrow={t('Servicios', 'Services')}
        title={t('En qué te podemos acompañar.', 'How we can help you.')}
        accentWords={t(['acompañar.'], ['you.'])}
        description={t(
          'Combinamos estos servicios según lo que cada proyecto necesite, del sitio web a los chatbots y las experiencias de realidad virtual y aumentada. Cuéntanos qué tienes en mente y preparamos una propuesta hecha a tu medida.',
          'We combine these services according to what each project needs, from the website to chatbots and virtual and augmented reality experiences. Tell us what you have in mind and we will put together a proposal made to measure.',
        )}
      />

      {/* Service detail blocks */}
      <Section divider={false} className="pt-0 md:pt-0">
        <div className="flex flex-col">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 border-t border-white/6 py-14 first:border-t-0 md:py-20"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className="lg:col-span-1">
                    <span className="font-display text-2xl text-accent/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="mb-6 flex h-12 w-12 items-center justify-center border border-accent/25 bg-accent/8">
                      <Icon
                        size={21}
                        strokeWidth={1.5}
                        className="text-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="font-headline-md text-2xl tracking-tight md:text-3xl">
                      {pick(service.title, lang)}
                    </h2>
                    {/*
                      max-w-prose acota la linea a ~65 caracteres. Sin el, en
                      pantallas de 1440px la descripcion llega a ~110 y el ojo
                      pierde el salto de renglon.
                    */}
                    <p className="mt-4 max-w-prose font-body-lg text-[1.05rem] leading-relaxed text-outline text-pretty">
                      {pick(service.description, lang)}
                    </p>

                    <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
                      <div>
                        <dt className="font-label-caps text-label-caps uppercase text-outline/60">
                          {t('Inversión', 'Investment')}
                        </dt>
                        <dd className="mt-1.5 font-headline-md text-lg text-accent">
                          {t('Cotizamos según el proyecto', 'Quoted per project')}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-label-caps text-label-caps uppercase text-outline/60">
                          {t('Plazo', 'Timeline')}
                        </dt>
                        <dd className="mt-1.5 font-headline-md text-lg text-on-surface">
                          {t('Según el alcance', 'Depends on scope')}
                        </dd>
                      </div>
                    </dl>

                    <Link
                      to={`/contacto?servicio=${service.slug}`}
                      className="mt-8 inline-flex min-h-12 items-center gap-2 border border-accent/35 px-6 font-label-caps text-label-caps uppercase text-accent transition-colors duration-300 hover:border-accent"
                    >
                      {t('Cotizar este servicio', 'Get a quote for this')}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="mb-3 font-label-caps text-label-caps uppercase text-on-surface">
                      {t('Qué incluye', 'What it includes')}
                    </h3>
                    {/*
                      Aclara que la lista es orientativa: lo que entra en cada
                      proyecto se decide con el cliente, no es un paquete fijo.
                    */}
                    <p className="mb-6 font-body-md text-[0.92rem] leading-relaxed text-outline/70 text-pretty">
                      {t(
                        'Cada proyecto se arma en función de lo que necesitas, así que esto es una guía de lo que solemos incluir.',
                        'Every project is put together around what you need, so this is a guide to what we usually include.',
                      )}
                    </p>
                    <ul className="flex flex-col gap-3.5">
                      {pick(service.deliverables, lang).map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Check
                            size={16}
                            className="mt-1 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span className="font-body-md text-[0.97rem] leading-relaxed text-outline">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-surface-container-lowest/70">
        <SectionHeading
          eyebrow={t('Preguntas frecuentes', 'FAQ')}
          title={t('Preguntas frecuentes.', 'Frequently asked questions.')}
          accentWords={t(['frecuentes.'], ['questions.'])}
        />

        <RevealGroup className="mt-14 flex flex-col" stagger={0.08}>
          {FAQ.map((item, index) => (
            <RevealItem
              key={item.q.es}
              className="border-b border-white/6 first:border-t first:border-white/6"
            >
              {/*
                El primero abierto: sirve de ejemplo de que el bloque se
                despliega. Con todos cerrados la seccion parece una lista de
                titulares sin respuesta.
              */}
              <details className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-headline-md text-lg tracking-tight text-on-surface transition-colors hover:text-accent md:text-xl [&::-webkit-details-marker]:hidden">
                  {pick(item.q, lang)}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center border border-accent/30 text-xl leading-none text-accent transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mb-7 max-w-prose font-body-md text-[0.97rem] leading-relaxed text-outline text-pretty">
                  {pick(item.a, lang)}
                </p>
              </details>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal className="flex flex-col items-start justify-between gap-10 border border-surface-variant p-10 lg:flex-row lg:items-center lg:p-14">
          <div>
            <h2 className="font-headline-lg text-3xl tracking-tight text-balance md:text-4xl">
              {t('¿No sabes cuál necesitas?', 'Not sure which one you need?')}
            </h2>
            <p className="mt-4 max-w-xl font-body-lg text-body-lg text-outline text-pretty">
              {t(
                'Cuéntanos con calma qué necesitas resolver y te orientamos sobre qué haría falta. Y si creemos que otro equipo encaja mejor, te lo decimos con toda honestidad.',
                'Tell us calmly what you need to solve and we will point you towards what it would take. And if we think another team is a better fit, we will say so honestly.',
              )}
            </p>
          </div>
          {/* No shrink-0: at ~768px the two buttons side by side exceed the row. */}
          <div className="flex w-full flex-col gap-4 sm:flex-row lg:w-auto lg:shrink-0">
            <Magnetic strength={0.2}>
              <AttractButton to="/contacto">
                {t('Hablemos', "Let's talk")}
              </AttractButton>
            </Magnetic>
            <Link
              to="/proyectos"
              className="group inline-flex items-center justify-center gap-2 border border-outline/25 px-8 py-4 font-label-caps text-label-caps uppercase text-on-surface transition-all duration-500 ease-luxe hover:border-accent/70 hover:text-accent"
            >
              {t('Ver proyectos', 'See projects')}
              <ArrowRight
                size={14}
                className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
