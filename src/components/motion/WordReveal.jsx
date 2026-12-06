import { Fragment } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

const EASE = [0.2, 0.8, 0.2, 1]

/**
 * Reveals a heading word by word with a masked upward slide.
 *
 * Each word sits in an `overflow-hidden` span so the slide reads as the text
 * rising into view rather than fading in place. `accent` marks words to render
 * in the accent colour.
 *
 * The full string stays readable to assistive tech via `aria-label`, with the
 * animated fragments hidden — otherwise screen readers announce it word by word.
 */
export function WordReveal({
  text,
  className,
  accentWords = [],
  delay = 0,
  stagger = 0.06,
  as = 'h1',
  once = true,
}) {
  const prefersReduced = usePrefersReducedMotion()
  const Tag = as
  const words = text.split(' ')

  const isAccent = (word) =>
    accentWords.some((a) => word.toLowerCase().startsWith(a.toLowerCase()))

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {words.map((word, i) => (
          <span key={i} className={isAccent(word) ? 'text-accent' : undefined}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    )
  }

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.4 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
      >
        {words.map((word, i) => (
          <Fragment key={i}>
            <span
              className="inline-block overflow-hidden align-bottom"
              // Padding keeps descenders (g, y, p) from being clipped by the mask.
              style={{ paddingBottom: '0.12em', marginBottom: '-0.12em' }}
            >
              <motion.span
                className={cn(
                  'inline-block will-change-transform',
                  isAccent(word) && 'text-accent',
                )}
                variants={{
                  hidden: { y: '110%' },
                  visible: { y: 0, transition: { duration: 0.85, ease: EASE } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {/*
              El separador va FUERA de la caja enmascarada y es un espacio
              normal, no &nbsp;. Dentro, el inline-block lo colapsaba y el nbsp
              impedia el salto de linea: en movil el titular desbordaba en vez
              de repartirse en varias lineas.
            */}
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}
