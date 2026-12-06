import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { usePointerFine } from '@/hooks/usePointerFine'

/**
 * Magnetic hover: the element leans a few pixels toward the cursor and springs
 * back on leave. Pure transform, driven by motion values (no re-render).
 *
 * Disabled for coarse pointers — on touch there is no hover, and the transform
 * would only fire after a tap, which reads as a glitch.
 */
export function Magnetic({ children, strength = 0.25, className }) {
  const ref = useRef(null)
  const prefersReduced = usePrefersReducedMotion()
  const finePointer = usePointerFine()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const disabled = prefersReduced || !finePointer

  const handleMove = (event) => {
    if (disabled) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  if (disabled) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  )
}
