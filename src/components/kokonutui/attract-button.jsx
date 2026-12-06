'use client'
/**
 * Attract Button — from KokonutUI (@kokonutui/attract-button)
 * @author: @dorianbaffier
 * @license: MIT
 * @website: https://kokonutui.com
 *
 * Adapted for Connectastudio:
 *  - Default palette swapped for the brand accent (violet).
 *  - Label is a child instead of the hardcoded "Hover me" / magnet icon.
 *  - Honours prefers-reduced-motion: particles are not rendered at all, so the
 *    button degrades to a clean solid CTA with no springs running.
 */

import { motion, useAnimation } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

export default function AttractButton({
  className,
  children = 'Empezar proyecto',
  particleCount = 10,
  variant = 'solid',
  // When `to` is present this renders a router Link instead of a <button>,
  // so the CTA stays valid HTML and gets real link semantics.
  to,
  ...props
}) {
  const [isAttracting, setIsAttracting] = useState(false)
  const [particles, setParticles] = useState([])
  const particlesControl = useAnimation()
  const prefersReduced = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReduced) {
      setParticles([])
      return
    }
    setParticles(
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 260 - 130,
        y: Math.random() * 260 - 130,
      })),
    )
  }, [particleCount, prefersReduced])

  const handleInteractionStart = useCallback(async () => {
    if (prefersReduced) return
    setIsAttracting(true)
    await particlesControl.start({
      x: 0,
      y: 0,
      transition: { type: 'spring', stiffness: 50, damping: 10 },
    })
  }, [particlesControl, prefersReduced])

  const handleInteractionEnd = useCallback(async () => {
    if (prefersReduced) return
    setIsAttracting(false)
    await particlesControl.start((i) => ({
      x: particles[i]?.x ?? 0,
      y: particles[i]?.y ?? 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    }))
  }, [particlesControl, particles, prefersReduced])

  const palette =
    variant === 'solid'
      ? [
          'bg-accent-solid text-on-accent',
          'hover:brightness-110',
          'shadow-[0_0_0_1px_rgba(157,140,255,0.45),0_18px_45px_-22px_rgba(124,92,255,0.9)]',
        ]
      : [
          'bg-transparent text-accent',
          'border border-accent/35 hover:border-accent/70',
        ]

  const sharedClassName = cn(
    'group relative inline-flex h-auto min-w-52 touch-none items-center justify-center overflow-hidden rounded-full',
    'px-10 py-4 font-label-caps text-label-caps tracking-[0.18em] uppercase',
    'transition-all duration-500 ease-luxe active:scale-[0.98]',
    ...palette,
    className,
  )

  const handlers = {
    onMouseEnter: handleInteractionStart,
    onMouseLeave: handleInteractionEnd,
    onTouchStart: handleInteractionStart,
    onTouchEnd: handleInteractionEnd,
  }

  const Wrapper = to ? Link : Button
  const wrapperProps = to
    ? { to, className: sharedClassName, ...handlers, ...props }
    : { className: sharedClassName, ...handlers, ...props }

  return (
    <Wrapper {...wrapperProps}>
      {particles.map((particle, index) => (
        <motion.span
          aria-hidden="true"
          key={particle.id}
          custom={index}
          animate={particlesControl}
          initial={{ x: particle.x, y: particle.y }}
          className={cn(
            'pointer-events-none absolute h-1 w-1 rounded-full',
            variant === 'solid' ? 'bg-on-accent/50' : 'bg-accent',
            'transition-opacity duration-300',
            isAttracting ? 'opacity-90' : 'opacity-0',
          )}
        />
      ))}
      <span className="relative flex w-full items-center justify-center gap-3">
        {children}
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-500 ease-luxe group-hover:translate-x-1"
        >
          &rarr;
        </span>
      </span>
    </Wrapper>
  )
}
