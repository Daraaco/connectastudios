import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/**
 * Infinite horizontal marquee.
 *
 * The track holds two identical copies of the children and translates by
 * exactly -50%, so the loop is seamless. Animating a single `x` transform on
 * one element keeps this cheap; the wrapper masks both edges so items fade out
 * instead of clipping abruptly.
 *
 * Under reduced motion it renders a static, wrapped row instead of scrolling.
 */
export function Marquee({
  children,
  className,
  duration = 34,
  reverse = false,
  fade = true,
}) {
  const prefersReduced = usePrefersReducedMotion()

  if (prefersReduced) {
    return (
      <div
        className={cn(
          'flex flex-wrap items-center justify-center gap-x-12 gap-y-5',
          className,
        )}
      >
        {children}
      </div>
    )
  }

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={
        fade
          ? {
              maskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            }
          : undefined
      }
    >
      <motion.div
        className="flex w-max items-center will-change-transform"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        <div className="flex items-center">{children}</div>
        {/* Duplicate copy: the -50% shift lands exactly on the seam. */}
        <div className="flex items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  )
}
