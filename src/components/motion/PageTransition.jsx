import { motion, useScroll, useSpring } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const EASE = [0.2, 0.8, 0.2, 1]

/**
 * Wraps each routed page so navigation cross-fades instead of snapping.
 *
 * Deliberately understated — a short fade with a few pixels of lift. Anything
 * heavier (slides, curtains) makes every click feel slow, which works against
 * the "fast site" goal.
 */
export function PageTransition({ children }) {
  const prefersReduced = usePrefersReducedMotion()

  if (prefersReduced) return <>{children}</>

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Thin accent-coloured progress bar pinned to the top of the viewport.
 * Uses scaleX on a scroll-linked spring — no layout, no re-renders.
 */
export function ScrollProgress() {
  const prefersReduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (prefersReduced) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-100 h-px origin-left bg-accent/70"
    />
  )
}
