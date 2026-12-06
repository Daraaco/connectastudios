import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, useAnimationFrame, useMotionValue } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/**
 * Texto circular giratorio — adaptado de Originkit ("Text Ring").
 *
 * Cambios respecto al original:
 *  - TypeScript -> JSX, y `framer-motion` -> `motion/react` (la librería del proyecto).
 *  - La detección de reduced-motion usa `usePrefersReducedMotion`, que reacciona
 *    si el usuario cambia la preferencia con la página abierta. El original la
 *    leía una sola vez por render y se quedaba desincronizado.
 *  - Paleta y tipografía por defecto alineadas con los tokens del sitio.
 *
 * Las letras se posicionan una a una sobre la circunferencia midiendo su ancho
 * real en un canvas, de modo que el interletrado se reparte de forma uniforme
 * en vez de amontonarse. Solo se anima `rotate` sobre un contenedor.
 */

const MAX_WORDS = 10
const MAX_REPEATS = 48
const DEFAULT_WORDS = ['CIRCULAR', 'TEXT']
const DEFAULT_SEPARATOR = '⁕'
const DEFAULT_DIAMETER = 320

const DEFAULT_FONT = {
  fontFamily: 'Inter',
  fontWeight: 400,
  fontSize: '24px',
  letterSpacing: '0.02em',
  lineHeight: '1em',
  textAlign: 'center',
}

/** Grados por segundo para dar una vuelta completa en `durationSec`. */
const degreesPerSecond = (durationSec) =>
  Number.isFinite(durationSec) && durationSec > 0 ? 360 / durationSec : 0

const resolveHoverDuration = (hoverSpeed) =>
  Number.isFinite(hoverSpeed) ? Math.min(8, Math.max(1, hoverSpeed)) : 5

const parseFontSizePx = (fontSize) => {
  if (typeof fontSize === 'number') return fontSize
  if (typeof fontSize === 'string' && fontSize.length > 0) {
    const parsed = Number.parseFloat(fontSize)
    if (Number.isFinite(parsed)) return parsed
  }
  return 24
}

const parseLetterSpacingPx = (letterSpacing, fontSizePx) => {
  if (typeof letterSpacing === 'number') return letterSpacing
  if (typeof letterSpacing !== 'string' || letterSpacing.length === 0) return 0

  if (letterSpacing.endsWith('em')) {
    const em = Number.parseFloat(letterSpacing)
    return Number.isFinite(em) ? em * fontSizePx : 0
  }

  const parsed = Number.parseFloat(letterSpacing)
  return Number.isFinite(parsed) ? parsed : 0
}

const parseFontWeight = (fontWeight) => {
  if (typeof fontWeight === 'number') return String(fontWeight)
  if (typeof fontWeight === 'string' && fontWeight.length > 0) return fontWeight
  return '900'
}

const parseFontFamily = (fontFamily) => {
  if (typeof fontFamily === 'string' && fontFamily.length > 0) {
    return fontFamily.split(',')[0]?.trim().replace(/['"]/g, '') || 'sans-serif'
  }
  return 'sans-serif'
}

const cleanWords = (words) => {
  const cleaned = (words ?? [])
    .map((word) => word.trim())
    .filter(Boolean)
    .slice(0, MAX_WORDS)
  return cleaned.length > 0 ? cleaned : DEFAULT_WORDS
}

/** Un tramo que termina en separador, para que las repeticiones encajen. */
const buildSegment = (words, separator) => {
  const glyph =
    (separator && separator.length > 0 ? separator : DEFAULT_SEPARATOR).trim() ||
    DEFAULT_SEPARATOR
  return `${words.join(` ${glyph} `)} ${glyph} `
}

const measureGlyphWidths = (letters, fontSizePx, fontWeight, fontFamily) => {
  if (letters.length === 0) return []

  const fallback = () =>
    letters.map((letter) =>
      letter === ' ' ? fontSizePx * 0.35 : fontSizePx * 0.55,
    )

  if (typeof document === 'undefined') return fallback()

  const context = document.createElement('canvas').getContext('2d')
  if (!context) return fallback()

  context.font = `${fontWeight} ${fontSizePx}px ${fontFamily}`
  return letters.map((letter) =>
    context.measureText(letter === ' ' ? ' ' : letter).width,
  )
}

const sum = (values) => values.reduce((total, value) => total + value, 0)

/**
 * Reparte las letras sobre la circunferencia.
 *
 * El interletrado de la fuente es el mínimo: solo se comprime si una vuelta no
 * cabe. Las palabras cortas se repiten hasta llenar el anillo y después el
 * espaciado se expande para cubrirlo exactamente.
 */
const buildFittedCircleText = (
  words,
  separator,
  circumference,
  fontSizePx,
  fontWeight,
  fontFamily,
  preferredLetterSpacing,
) => {
  const preferred = Math.max(0, preferredLetterSpacing)
  const segment = buildSegment(words, separator)
  const segmentLetters = Array.from(segment)

  if (segmentLetters.length === 0 || circumference <= 0) {
    return { letters: [], letterSpacingPx: preferred, content: '', angles: [] }
  }

  const measure = (letters) =>
    sum(measureGlyphWidths(letters, fontSizePx, fontWeight, fontFamily))

  const solveSpacing = (glyphTotal, count) =>
    count <= 0 ? preferred : (circumference - glyphTotal) / count

  const segmentArc = measure(segmentLetters) + preferred * segmentLetters.length

  let repeats = Math.min(
    MAX_REPEATS,
    Math.max(1, Math.ceil(circumference / Math.max(segmentArc, 1))),
  )
  let content = segment.repeat(repeats)
  let letters = Array.from(content)
  let letterSpacingPx = solveSpacing(measure(letters), letters.length)

  // Demasiadas repeticiones: el texto no cabe, se quitan vueltas.
  while (letterSpacingPx < preferred && repeats > 1) {
    repeats -= 1
    content = segment.repeat(repeats)
    letters = Array.from(content)
    letterSpacingPx = solveSpacing(measure(letters), letters.length)
  }

  if (letterSpacingPx < preferred) {
    letterSpacingPx = Math.max(0, letterSpacingPx)
  }

  // Sobra hueco: se añaden repeticiones mientras no obliguen a comprimir.
  const stretchLimit = Math.max(preferred * 2.5, fontSizePx * 0.75)
  while (letterSpacingPx > stretchLimit && repeats < MAX_REPEATS) {
    const nextContent = segment.repeat(repeats + 1)
    const nextLetters = Array.from(nextContent)
    const nextSpacing = solveSpacing(measure(nextLetters), nextLetters.length)
    if (nextSpacing < preferred) break
    repeats += 1
    content = nextContent
    letters = nextLetters
    letterSpacingPx = nextSpacing
  }

  const widths = measureGlyphWidths(letters, fontSizePx, fontWeight, fontFamily)
  const totalArc = sum(widths) + letterSpacingPx * letters.length

  // Ángulo del centro de cada glifo, acumulando anchos reales.
  const angles = []
  let cursor = 0
  for (let i = 0; i < letters.length; i += 1) {
    const width = widths[i] ?? 0
    angles.push(totalArc > 0 ? ((cursor + width / 2) / totalArc) * 360 : 0)
    cursor += width + letterSpacingPx
  }

  return { letters, letterSpacingPx, content, angles }
}

export function CircularText({
  words = DEFAULT_WORDS,
  separator = DEFAULT_SEPARATOR,
  diameter = DEFAULT_DIAMETER,
  font = DEFAULT_FONT,
  color = 'currentColor',
  /** 'speed' | 'pause' | 'scale' */
  onHover = 'speed',
  hoverScale = 0.8,
  /** Segundos por vuelta al pasar el cursor (1–8). */
  hoverSpeed = 5,
  /** Segundos por vuelta en reposo. */
  duration = 20,
  delay = 0,
  className,
  style,
  children,
}) {
  const frameRef = useRef(null)
  const prefersReduced = usePrefersReducedMotion()
  const [size, setSize] = useState({ width: diameter, height: diameter })

  const rotation = useMotionValue(0)
  const scale = useMotionValue(1)
  const spinRateRef = useRef(0)
  const pausedRef = useRef(false)
  const delayUntilRef = useRef(0)
  const scaleAnimRef = useRef(null)

  const spinDuration = Number.isFinite(duration) && duration > 0 ? duration : 0
  const spinDelay = Number.isFinite(delay) && delay > 0 ? delay : 0

  const mergedFont = useMemo(() => ({ ...DEFAULT_FONT, ...font }), [font])
  const fontSizePx = parseFontSizePx(mergedFont.fontSize)
  const preferredLetterSpacing = parseLetterSpacingPx(
    mergedFont.letterSpacing,
    fontSizePx,
  )
  const fontWeight = parseFontWeight(mergedFont.fontWeight)
  const fontFamily = parseFontFamily(mergedFont.fontFamily)

  const safeDiameter = Math.max(100, diameter)

  useLayoutEffect(() => {
    const node = frameRef.current
    if (!node) return

    const updateSize = (width, height) => {
      const nextWidth = Math.max(0, Math.floor(width))
      const nextHeight = Math.max(0, Math.floor(height))

      // Una medida de 0 se ignora en vez de sustituirse por `safeDiameter`.
      // Devolver un tamaño distinto del medido hacía que el ResizeObserver
      // volviera a dispararse con el valor viejo, entrando en un bucle de
      // renders que dejaba la página en negro.
      if (nextWidth < 2 || nextHeight < 2) return

      setSize((prev) =>
        prev.width === nextWidth && prev.height === nextHeight
          ? prev
          : { width: nextWidth, height: nextHeight },
      )
    }

    updateSize(node.clientWidth, node.clientHeight)

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) updateSize(entry.contentRect.width, entry.contentRect.height)
    })

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const maxFrameSize = Math.max(0, Math.min(size.width, size.height))
  const ringSize =
    maxFrameSize > 0 ? Math.min(safeDiameter, maxFrameSize) : safeDiameter
  const radius = Math.max(8, ringSize / 2 - fontSizePx * 0.55)
  const circumference = 2 * Math.PI * radius

  const wordList = useMemo(() => cleanWords(words), [words])

  const { letters, letterSpacingPx, content, angles } = useMemo(
    () =>
      buildFittedCircleText(
        wordList,
        separator,
        circumference,
        fontSizePx,
        fontWeight,
        fontFamily,
        preferredLetterSpacing,
      ),
    [
      wordList,
      separator,
      circumference,
      fontSizePx,
      fontWeight,
      fontFamily,
      preferredLetterSpacing,
    ],
  )

  useEffect(() => {
    if (prefersReduced || spinDuration <= 0) {
      spinRateRef.current = 0
      pausedRef.current = true
      delayUntilRef.current = 0
      scaleAnimRef.current?.stop()
      scale.set(1)
      return
    }

    pausedRef.current = false
    spinRateRef.current = degreesPerSecond(spinDuration)
    delayUntilRef.current =
      spinDelay > 0 ? performance.now() + spinDelay * 1000 : 0
    scaleAnimRef.current?.stop()
    scale.set(1)
  }, [prefersReduced, spinDuration, spinDelay, content, onHover, scale])

  useAnimationFrame((_, delta) => {
    if (pausedRef.current || spinRateRef.current === 0) return
    if (delayUntilRef.current > 0 && performance.now() < delayUntilRef.current) {
      return
    }
    delayUntilRef.current = 0

    // Se acota el delta para que una pestaña en segundo plano no dé un salto.
    const dt = Math.min(delta, 64) / 1000
    const next = (rotation.get() + spinRateRef.current * dt) % 360
    rotation.set(next < 0 ? next + 360 : next)
  })

  useEffect(() => () => scaleAnimRef.current?.stop(), [])

  const animateScale = (target) => {
    scaleAnimRef.current?.stop()
    scaleAnimRef.current = animate(scale, target, {
      type: 'spring',
      damping: 20,
      stiffness: 300,
    })
  }

  const handleHoverStart = () => {
    if (prefersReduced || !onHover || spinDuration <= 0) return

    const hoverRate = degreesPerSecond(resolveHoverDuration(hoverSpeed))

    if (onHover === 'pause') {
      pausedRef.current = true
      animateScale(1)
      return
    }

    pausedRef.current = false
    spinRateRef.current = hoverRate
    animateScale(
      onHover === 'scale' && Number.isFinite(hoverScale) ? hoverScale : 1,
    )
  }

  const handleHoverEnd = () => {
    if (prefersReduced || spinDuration <= 0) return

    pausedRef.current = false
    spinRateRef.current = degreesPerSecond(spinDuration)
    animateScale(1)
  }

  return (
    <div
      ref={frameRef}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        minWidth: safeDiameter,
        minHeight: safeDiameter,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <div
        onPointerEnter={handleHoverStart}
        onPointerLeave={handleHoverEnd}
        style={{
          position: 'relative',
          width: ringSize,
          height: ringSize,
          flexShrink: 0,
          borderRadius: '50%',
          touchAction: 'manipulation',
          userSelect: 'none',
        }}
      >
        <motion.div
          style={{
            ...mergedFont,
            letterSpacing: `${letterSpacingPx}px`,
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            color,
            textAlign: 'center',
            transformOrigin: 'center center',
            willChange: 'transform',
            pointerEvents: 'none',
            rotate: rotation,
            scale,
          }}
        >
          {letters.map((letter, i) => {
            const angle = angles[i] ?? 0
            const rad = (angle * Math.PI) / 180
            const x = radius * Math.cos(rad)
            const y = radius * Math.sin(rad)
            // +90° deja la letra perpendicular al radio (de pie sobre el anillo).
            const transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${angle + 90}deg)`

            return (
              <span
                key={`${letter}-${i}`}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  display: 'inline-block',
                  lineHeight: 1,
                  transform,
                  WebkitTransform: transform,
                }}
              >
                {letter === ' ' ? ' ' : letter}
              </span>
            )
          })}
        </motion.div>

        {/*
          Las letras sueltas son ruido para un lector de pantalla, así que van
          en `aria-hidden` y el texto completo se anuncia una sola vez aquí.
        */}
        <span className="sr-only">{content}</span>

        {/* Contenido centrado dentro del anillo (p. ej. un CTA). */}
        {children && (
          <div className="absolute inset-0 flex items-center justify-center">
            {children}
          </div>
        )}
      </div>
    </div>
  )
}
