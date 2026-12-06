import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const EASE = [0.2, 0.8, 0.2, 1]

/**
 * The single scroll-reveal primitive for the whole site.
 *
 * Animates only `opacity` and `transform` (never layout properties), fires once
 * per element, and collapses to a plain wrapper when the user prefers reduced
 * motion — in that case content renders at its final state with no transition.
 */
export function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 24,
  duration = 0.7,
  className,
  amount = 0.25,
  ...props
}) {
  const prefersReduced = usePrefersReducedMotion()
  const Component = motion[as] ?? motion.div

  if (prefersReduced) {
    const Static = as
    return (
      <Static className={className} {...props}>
        {children}
      </Static>
    )
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
      {...props}
    >
      {children}
    </Component>
  )
}

/**
 * Parent/child pair for staggered groups (service cards, project grid).
 * The parent owns the timing so children stay declarative.
 */
export function RevealGroup({
  children,
  as = 'div',
  className,
  stagger = 0.1,
  delayChildren = 0,
  amount = 0.2,
  ...props
}) {
  const prefersReduced = usePrefersReducedMotion()
  const Component = motion[as] ?? motion.div

  if (prefersReduced) {
    const Static = as
    return (
      <Static className={className} {...props}>
        {children}
      </Static>
    )
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
      {...props}
    >
      {children}
    </Component>
  )
}

export function RevealItem({
  children,
  as = 'div',
  className,
  y = 24,
  duration = 0.7,
  ...props
}) {
  const prefersReduced = usePrefersReducedMotion()
  const Component = motion[as] ?? motion.div

  if (prefersReduced) {
    const Static = as
    return (
      <Static className={className} {...props}>
        {children}
      </Static>
    )
  }

  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration, ease: EASE } },
      }}
      {...props}
    >
      {children}
    </Component>
  )
}
