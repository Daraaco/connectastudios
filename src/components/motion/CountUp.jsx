import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/**
 * Counts from 0 up to `to` the first time it scrolls into view.
 *
 * Driven by rAF against a wall-clock timestamp rather than a per-frame
 * increment, so the duration holds regardless of refresh rate. Only text
 * content changes — no transform, no layout thrash. `tabular-nums` keeps the
 * digits from reflowing the line as they tick.
 *
 * With reduced motion the final value is rendered immediately.
 */
export function CountUp({
  to,
  duration = 1600,
  prefix = '',
  suffix = '',
  pad = 0,
  decimals,
  className,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const prefersReduced = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return

    if (prefersReduced) {
      setValue(to)
      return
    }

    let frame
    let start

    const tick = (now) => {
      if (start === undefined) start = now
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // easeOutExpo — fast out of the gate, settles gently on the final number.
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)

      setValue(eased * to)

      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, prefersReduced, to, duration])

  /*
    Decimal targets (1.4s LCP, 4.7 rating) must keep their fraction — rounding
    to an integer would silently display the wrong figure. The number of decimals
    is inferred from the target unless `decimals` is passed explicitly.
  */
  const places =
    decimals ?? (String(to).includes('.') ? String(to).split('.')[1].length : 0)

  const fixed = value.toFixed(places)
  const shown =
    pad > 0
      ? fixed.padStart(pad + (places > 0 ? places + 1 : 0), '0')
      : fixed

  return (
    <span className={className} ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {shown}
      {suffix}
    </span>
  )
}
