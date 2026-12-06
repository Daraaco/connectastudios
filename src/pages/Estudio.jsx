import { PageHero, Section, SectionHeading } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { CountUp } from '@/components/motion/CountUp'
import { Marquee } from '@/components/motion/Marquee'
import { ParallaxImage } from '@/components/motion/Parallax'
import { Magnetic } from '@/components/motion/Magnetic'
import AttractButton from '@/components/kokonutui/attract-button'
import { STUDIO, TEAM, VALUES, STATS, STACK } from '@/data/content'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

export default function Estudio() {
  const { lang } = useLanguage()
  const t = useT()
  const m = meta('estudio', lang)

  return (
    <>
      <Seo
        title={m.title}
        description={m.description}
      />

      <PageHero
        eyebrow={t('El estudio', 'The studio')}
        title={t(
          'Doce personas, una obsesión compartida.',
          'Twelve people, one shared obsession.',
        )}
        accentWords={t(['compartida.'], ['obsession.'])}
        description={t(
          `Somos un estudio joven con base en ${STUDIO.city.es}, formado por gente que lleva años en desarrollo y diseño. Trabajamos con pocos proyectos a la vez para poder dedicarle atención de verdad a cada uno.`,
          `We are a young studio based in ${STUDIO.city.en}, made up of people with years of experience in development and design. We take on few projects at a time so we can give each one real attention.`,
        )}
      />

      {/* Studio image + intro */}
      <Section divider={false} className="pt-0 md:pt-0">
        <Reveal>
          <ParallaxImage
            src="/img/studio/office.jpg"
            alt={t(
              'Espacio de trabajo del estudio con mesas amplias y luz natural.',
              'The studio workspace with wide desks and natural light.',
            )}
            distance={34}
            className="aspect-21/9 border border-surface-variant"
            imgClassName="opacity-70 grayscale-[30%]"
          />
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <h2 className="font-headline-lg text-headline-lg tracking-tight text-balance">
              {t(
                'Artesanos de lo digital, estrategas del futuro.',
                'Digital craftspeople, strategists for what comes next.',
              )}
            </h2>
            <p className="mt-7 font-body-lg text-[1.08rem] leading-relaxed text-outline text-pretty">
              {t(
                'Somos un equipo multidisciplinar que cree en la intersección de la estética y la funcionalidad. No sólo creamos sitios web: construimos herramientas de negocio que la gente usa todos los días.',
                'We are a multidisciplinary team that believes in the meeting point of aesthetics and function. We do not just build websites: we build business tools people use every day.',
              )}
            </p>
            <p className="mt-5 font-body-md text-body-md leading-relaxed text-outline text-pretty">
              {t(
                'Trabajamos con un máximo de cinco proyectos simultáneos. Es una decisión deliberada: preferimos rechazar trabajo que diluir la atención. Si te decimos que sí, es porque tenemos el espacio para hacerlo bien.',
                'We work on a maximum of five projects at once. It is a deliberate decision: we would rather turn work down than spread our attention thin. If we say yes, it is because we have the room to do it properly.',
              )}
            </p>
            <p className="mt-5 font-body-md text-body-md leading-relaxed text-outline text-pretty">
              {t(
                'Cada proyecto es una oportunidad para desafiar los límites de lo posible y entregar una solución tan única como la marca que representa.',
                'Every project is a chance to push the limits of what is possible and deliver a solution as distinctive as the brand it represents.',
              )}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.15}>
            <ParallaxImage
              src="/img/studio/desk.jpg"
              alt={t(
                'Escritorio con bocetos, tipografía impresa y herramientas de diseño.',
                'A desk with sketches, printed typography and design tools.',
              )}
              distance={26}
              className="aspect-4/5 border border-surface-variant"
              imgClassName="opacity-70 grayscale-[30%]"
            />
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

      {/* Team */}
      <Section className="bg-surface-container-lowest/70">
        <SectionHeading
          eyebrow={t('Equipo', 'Team')}
          title={t(
            'Quién va a trabajar en tu proyecto.',
            'Who will be working on your project.',
          )}
          accentWords={t(['proyecto.'], ['project.'])}
          description={t(
            'Somos un equipo pequeño y multidisciplinar. Estas son las áreas que cubrimos, y con las que trabajarás de forma directa.',
            'We are a small, multidisciplinary team. These are the areas we cover, and the people you will work with directly.',
          )}
        />

        <RevealGroup
          className="mt-16 grid grid-cols-1 gap-x-gutter gap-y-14 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {TEAM.map((member, index) => (
            <RevealItem key={member.area.es} className="group">
              <div className="flex h-full flex-col border-t border-surface-variant pt-7 transition-colors duration-500 ease-luxe group-hover:border-accent/45">
                <span
                  aria-hidden="true"
                  className="font-display text-2xl tracking-tight text-accent/35 transition-colors duration-700 ease-luxe group-hover:text-accent/60"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-headline-md text-lg tracking-tight text-on-surface">
                  {pick(member.area, lang)}
                </h3>
                <p className="mt-3.5 font-body-md text-[0.92rem] leading-relaxed text-outline text-pretty">
                  {pick(member.summary, lang)}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeading
          eyebrow={t('Principios', 'Principles')}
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
              className="bg-surface-container-low/60 p-9 md:p-11"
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

      {/* Stack marquee */}
      <Section className="bg-surface-container-lowest/70">
        <Reveal>
          <p className="mb-10 text-center font-label-caps text-label-caps uppercase text-outline">
            {t('En lo que te podemos ayudar', 'What we can help you with')}
          </p>
        </Reveal>
        <Marquee duration={40}>
          {STACK[lang].map((tech) => (
            <span
              key={tech}
              className="mx-8 font-headline-md text-xl font-semibold whitespace-nowrap text-secondary-fixed-dim/40 sm:text-2xl"
            >
              {tech}
            </span>
          ))}
        </Marquee>
      </Section>

      <Section>
        <Reveal className="flex flex-col items-start justify-between gap-10 border border-surface-variant p-10 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="font-headline-lg text-3xl tracking-tight text-balance md:text-4xl">
              {t('¿Trabajamos juntos?', 'Shall we work together?')}
            </h2>
            <p className="mt-4 max-w-xl font-body-lg text-body-lg text-outline text-pretty">
              {t(
                'Tenemos espacio para dos proyectos más este trimestre.',
                'We have room for two more projects this quarter.',
              )}
            </p>
          </div>
          <Magnetic strength={0.2}>
            <AttractButton to="/contacto">
              {t('Hablemos', "Let's talk")}
            </AttractButton>
          </Magnetic>
        </Reveal>
      </Section>
    </>
  )
}
