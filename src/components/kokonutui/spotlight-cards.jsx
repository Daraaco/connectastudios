'use client'
/**
 * Spotlight Cards — from KokonutUI (@kokonutui/spotlight-cards)
 * @license: MIT
 * @website: https://kokonutui.com
 *
 * Adapted for Connectastudio:
 *  - Multi-colour default palette replaced by a single accent accent; the
 *    brief allows exactly one accent colour, so per-card hues are gone.
 *  - Light-mode styling and the dot-grid dropped (the site is dark-only).
 *  - Wrapper chrome removed so the section owns its own heading and spacing.
 *  - Tilt and glow disabled under prefers-reduced-motion; the border-to-accent
 *    hover still reads as feedback without any movement.
 *  - Bilingue: `title` y `summary` de content.js son objetos {es, en}, asi que
 *    se resuelven con pick() antes de pintarlos. El `slug` pasa a ser la clave
 *    de React y del estado de hover, que antes era el titulo (ahora un objeto,
 *    y ademas cambiaba al cambiar de idioma).
 */

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { RevealItem } from '@/components/motion/Reveal'
import { useLanguage, pick } from '@/i18n/language'

const TILT_MAX = 5
const TILT_SPRING = { stiffness: 300, damping: 28 }
const GLOW_SPRING = { stiffness: 180, damping: 22 }
const ACCENT = '#9D8CFF'

function Card({ item, dimmed, onHoverStart, onHoverEnd }) {
  const Icon = item.icon
  const cardRef = useRef(null)
  const prefersReduced = usePrefersReducedMotion()
  const { lang } = useLanguage()

  const normX = useMotionValue(0.5)
  const normY = useMotionValue(0.5)

  const rawRotateX = useTransform(normY, [0, 1], [TILT_MAX, -TILT_MAX])
  const rawRotateY = useTransform(normX, [0, 1], [-TILT_MAX, TILT_MAX])

  const rotateX = useSpring(rawRotateX, TILT_SPRING)
  const rotateY = useSpring(rawRotateY, TILT_SPRING)
  const glowOpacity = useSpring(0, GLOW_SPRING)

  const handleMouseMove = (event) => {
    if (prefersReduced) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    normX.set((event.clientX - rect.left) / rect.width)
    normY.set((event.clientY - rect.top) / rect.height)
  }

  const handleMouseEnter = () => {
    if (!prefersReduced) glowOpacity.set(1)
    onHoverStart()
  }

  const handleMouseLeave = () => {
    normX.set(0.5)
    normY.set(0.5)
    glowOpacity.set(0)
    onHoverEnd()
  }

  const motionStyle = prefersReduced
    ? undefined
    : { rotateX, rotateY, transformPerspective: 1000 }

  return (
    <RevealItem y={28}>
      <motion.div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        animate={
          prefersReduced ? undefined : { opacity: dimmed ? 0.55 : 1 }
        }
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={motionStyle}
        className={cn(
          'group relative flex h-full flex-col gap-6 overflow-hidden p-8 sm:p-10',
          'border border-surface-variant bg-surface-container-low/70',
          'transition-colors duration-500 ease-luxe hover:border-accent/60',
        )}
      >
        {/* Hover glow — a soft accent wash from the top-left. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: prefersReduced ? 0 : glowOpacity,
            background: `radial-gradient(ellipse at 15% 10%, ${ACCENT}1f, transparent 62%)`,
          }}
        />

        <div className="relative z-10 flex h-11 w-11 items-center justify-center border border-accent/25 bg-accent/8">
          <Icon
            aria-hidden="true"
            size={19}
            strokeWidth={1.5}
            className="text-accent"
          />
        </div>

        <div className="relative z-10 flex flex-col gap-3">
          <h3 className="font-headline-md text-[1.35rem] leading-snug tracking-tight text-on-surface">
            {pick(item.title, lang)}
          </h3>
          <p className="font-body-md text-[0.95rem] leading-relaxed text-outline text-pretty">
            {pick(item.summary ?? item.description, lang)}
          </p>
        </div>

        {/* Bottom hairline that draws in on hover. */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-0 bg-linear-to-r from-accent to-transparent transition-all duration-700 ease-luxe group-hover:w-full"
        />
      </motion.div>
    </RevealItem>
  )
}

export default function SpotlightCards({ items = [], className }) {
  // Se guarda el slug, no el titulo: es estable entre idiomas.
  const [hoveredSlug, setHoveredSlug] = useState(null)

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-px border border-surface-variant bg-surface-variant sm:grid-cols-2 lg:grid-cols-3',
        className,
      )}
    >
      {items.map((item) => (
        <Card
          key={item.slug}
          item={item}
          dimmed={hoveredSlug !== null && hoveredSlug !== item.slug}
          onHoverStart={() => setHoveredSlug(item.slug)}
          onHoverEnd={() => setHoveredSlug(null)}
        />
      ))}
    </div>
  )
}
