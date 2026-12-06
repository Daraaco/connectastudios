import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'

/** Consistent outer shell: max width, responsive gutters, hairline divider. */
export function Section({ id, className, divider = true, children }) {
  return (
    <section
      id={id}
      className={cn(
        'mx-auto max-w-container-max px-margin-mobile py-24 md:px-margin-desktop md:py-stack-lg',
        divider && 'border-t border-white/6',
        className,
      )}
    >
      {children}
    </section>
  )
}

/** Eyebrow + heading pair used by content sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  accentWords = [],
}) {
  return (
    <div className={cn('max-w-3xl', className)}>
      {eyebrow && (
        <Reveal>
          <span className="mb-5 flex items-center gap-3 font-label-caps text-label-caps uppercase text-accent">
            <span className="h-px w-6 bg-accent/50" aria-hidden="true" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <WordReveal
        as="h2"
        text={title}
        accentWords={accentWords}
        className="font-headline-lg text-headline-lg tracking-tight text-balance"
      />
      {description && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-xl font-body-lg text-body-lg text-outline text-pretty">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

/**
 * Masthead for inner pages. Deliberately shorter than the home hero so the
 * first real content sits close to the fold.
 */
export function PageHero({ eyebrow, title, description, accentWords = [], children }) {
  return (
    <header className="relative overflow-hidden">
      {/*
        Velo oscuro sobre el fondo global, igual que en el Hero: el shader ya
        aporta el color, esta capa solo protege la legibilidad del titular.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(105% 80% at 20% 40%, rgba(11,10,18,0.92) 0%, rgba(11,10,18,0.55) 50%, transparent 75%)',
        }}
      />
      <div className="mx-auto max-w-container-max px-margin-mobile pt-36 pb-16 md:px-margin-desktop md:pt-44 md:pb-24">
        <Reveal>
          <span className="mb-6 flex items-center gap-3 font-label-caps text-label-caps uppercase text-accent">
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
            {eyebrow}
          </span>
        </Reveal>

        <WordReveal
          as="h1"
          text={title}
          accentWords={accentWords}
          className="max-w-4xl font-display text-display leading-[1.05] tracking-tight text-balance"
        />

        {description && (
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl font-body-lg text-body-lg text-outline text-pretty">
              {description}
            </p>
          </Reveal>
        )}

        {children && <Reveal delay={0.3}>{children}</Reveal>}
      </div>
    </header>
  )
}
