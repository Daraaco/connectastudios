import { Check } from 'lucide-react'
import { PageHero, Section, SectionHeading } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { CountUp } from '@/components/motion/CountUp'
import { Magnetic } from '@/components/motion/Magnetic'
import AttractButton from '@/components/kokonutui/attract-button'
import { PROCESS, VALUES } from '@/data/content'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

export default function Proceso() {
  const { lang } = useLanguage()
  const t = useT()
  const m = meta('proceso', lang)

  return (
    <>
      <Seo
        title={m.title}
        description={m.description}
      />

      <PageHero
        eyebrow={t('Nuestra ruta', 'Our path')}
        title={t(
          'Un proceso claro, de principio a fin.',
          'A clear process, from start to finish.',
        )}
        accentWords={t(['fin.'], ['finish.'])}
        description={t(
          'Cuatro fases con entregables definidos y acceso permanente a lo que estamos construyendo. La idea es sencilla: que en todo momento sepas cómo va tu proyecto y puedas opinar mientras aún es fácil ajustar.',
          'Four phases with defined deliverables and permanent access to what we are building. The idea is simple: that you always know how your project is going and can weigh in while changes are still easy to make.',
        )}
      />

      {/* Phases */}
      <Section divider={false} className="pt-0 md:pt-0">
        <div className="flex flex-col">
          {PROCESS.map((phase) => (
            <Reveal
              key={phase.step}
              className="border-t border-white/6 py-14 first:border-t-0 md:py-20"
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-3">
                  <p className="font-display text-6xl leading-none text-accent md:text-7xl">
                    <CountUp to={phase.step} pad={2} duration={900} />
                  </p>
                  <p className="mt-5 font-label-caps text-label-caps uppercase tracking-[0.16em] text-outline">
                    {pick(phase.duration, lang)}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <h2 className="font-headline-md text-2xl tracking-tight md:text-3xl">
                    {pick(phase.title, lang)}
                  </h2>
                  <p className="mt-4 max-w-prose font-body-lg text-[1.05rem] leading-relaxed text-outline text-pretty">
                    {pick(phase.detail, lang)}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="mb-5 font-label-caps text-label-caps uppercase text-on-surface">
                    {t('Entregables', 'Deliverables')}
                  </h3>
                  <ul className="flex flex-col gap-3.5">
                    {pick(phase.outputs, lang).map((output) => (
                      <li key={output} className="flex items-start gap-3">
                        <Check
                          size={16}
                          className="mt-1 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="font-body-md text-[0.95rem] leading-relaxed text-outline">
                          {output}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Principles */}
      <Section className="bg-surface-container-lowest/70">
        <SectionHeading
          eyebrow={t('Cómo trabajamos', 'How we work')}
          title={t('Cómo nos gusta trabajar.', 'How we like to work.')}
          accentWords={t(['trabajar.'], ['work.'])}
        />

        <RevealGroup
          className="mt-14 grid grid-cols-1 gap-px border border-surface-variant bg-surface-variant sm:grid-cols-2"
          stagger={0.1}
        >
          {VALUES.map((value) => (
            <RevealItem
              key={value.title.es}
              className="bg-surface-container-lowest/70 p-9 md:p-11"
            >
              <h3 className="font-headline-md text-xl tracking-tight text-accent">
                {pick(value.title, lang)}
              </h3>
              <p className="mt-4 font-body-md text-[0.97rem] leading-relaxed text-outline text-pretty">
                {pick(value.body, lang)}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section>
        <Reveal className="flex flex-col items-start justify-between gap-10 border border-surface-variant p-10 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="font-headline-lg text-3xl tracking-tight text-balance md:text-4xl">
              {t('¿Empezamos por el descubrimiento?', 'Shall we start with discovery?')}
            </h2>
            <p className="mt-4 max-w-xl font-body-lg text-body-lg text-outline text-pretty">
              {t(
                'La primera llamada es gratis y sirve para ver si encajamos.',
                'The first call is free and helps us see whether we are a good fit.',
              )}
            </p>
          </div>
          <Magnetic strength={0.2}>
            <AttractButton to="/contacto">
              {t('Agendar llamada', 'Book a call')}
            </AttractButton>
          </Magnetic>
        </Reveal>
      </Section>
    </>
  )
}
