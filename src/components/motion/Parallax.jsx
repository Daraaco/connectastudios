import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/**
 * Subtle scroll parallax. Drives `y` from a scroll-linked motion value, so
 * there is no React re-render per frame and only `transform` changes.
 *
 * `distance` is in pixels of total travel across the element's scroll range.
 * Kept small on purpose — large offsets read as a gimmick and can leave gaps.
 */
export function Parallax({ children, className, distance = 60, ...props }) {
  const ref = useRef(null)
  const prefersReduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])

  if (prefersReduced) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    )
  }

  return (
    <div ref={ref} className={cn('relative', className)} {...props}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Parallax variant for background images inside a fixed-aspect frame.
 * The inner image is scaled up so the travel never exposes an edge.
 *
 * `priority` desactiva la carga diferida: se usa en la imagen que entra en la
 * primera pantalla, porque para ésa `loading="lazy"` retrasa el LCP en vez de
 * mejorarlo. El resto del sitio se queda con el comportamiento diferido.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  distance = 40,
  imgClassName,
  priority = false,
}) {
  const ref = useRef(null)
  const prefersReduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${distance}px`, `${distance}px`],
  )

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        style={prefersReduced ? undefined : { y }}
        className={cn(
          'h-full w-full object-cover',
          // Overscale leaves room for the parallax travel.
          !prefersReduced && 'scale-110',
          imgClassName,
        )}
      />
    </div>
  )
}
