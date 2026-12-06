import { useEffect, useState } from 'react'

const QUERY = '(hover: hover) and (pointer: fine)'

/**
 * True when the device has a real hover-capable pointer (mouse/trackpad).
 *
 * Used to skip hover-only effects on touch devices, where they either never
 * fire or fire once after a tap and look like a bug.
 */
export function usePointerFine() {
  const [fine, setFine] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(QUERY).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const mql = window.matchMedia(QUERY)
    const onChange = (event) => setFine(event.matches)

    setFine(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return fine
}
