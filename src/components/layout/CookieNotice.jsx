import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { COOKIE_SETTINGS_EVENT } from '@/lib/cookieSettings'
import { useT } from '@/i18n/language'

const STORAGE_KEY = 'cs_cookie_consent'
const EASE = [0.2, 0.8, 0.2, 1]

/**
 * Lee la decisión guardada. Va en try/catch porque en navegación privada, o
 * con el almacenamiento bloqueado, el propio acceso a localStorage lanza.
 */
function readConsent() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function writeConsent(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Si no se puede guardar, el aviso reaparecerá en la próxima visita.
    // Es el comportamiento correcto: sin registro, no hay consentimiento.
  }
}

/**
 * Aviso de cookies.
 *
 * Hoy el sitio no carga analítica ni scripts de terceros, así que aceptar y
 * rechazar no cambian qué se ejecuta: la decisión se guarda para no repetir el
 * aviso y para dejar constancia de la elección. El día que se añada Analytics
 * o un píxel, hay que condicionar su carga a que esto valga 'accepted'.
 */
export function CookieNotice() {
  const [visible, setVisible] = useState(false)
  const prefersReduced = usePrefersReducedMotion()
  const t = useT()

  useEffect(() => {
    // Sólo se muestra si no hay una decisión previa. El pequeño retardo evita
    // que el aviso compita con la animación de entrada del hero.
    if (readConsent()) return
    const timer = window.setTimeout(() => setVisible(true), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const reopen = () => setVisible(true)
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  const decide = useCallback((value) => {
    writeConsent(value)
    setVisible(false)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          // `role="dialog"` sin modal: informa, pero no bloquea la navegación
          // ni atrapa el foco, porque no hay nada que consentir para navegar.
          role="dialog"
          aria-label={t('Aviso de cookies', 'Cookie notice')}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-90 px-margin-mobile pb-5 md:px-margin-desktop md:pb-7"
        >
          <div className="mx-auto flex max-w-container-max flex-col gap-5 border border-surface-variant bg-surface-container-low/95 p-6 backdrop-blur-md md:flex-row md:items-center md:justify-between md:gap-8 md:p-7">
            <p className="font-body-md text-[0.94rem] leading-relaxed text-outline text-pretty">
              {t(
                'Usamos una sola cookie técnica para recordar esta elección. No usamos analítica ni publicidad.',
                'We use a single technical cookie to remember this choice. We use no analytics and no advertising.',
              )}{' '}
              <Link
                to="/cookies"
                className="text-accent underline underline-offset-4 transition-colors hover:text-accent-soft"
              >
                {t('Más información', 'Learn more')}
              </Link>
              .
            </p>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => decide('rejected')}
                className="min-h-11 border border-outline/25 px-6 py-2.5 font-label-caps text-label-caps uppercase tracking-[0.16em] text-on-surface transition-all duration-500 ease-luxe hover:border-accent/60 hover:text-accent"
              >
                {t('Rechazar', 'Decline')}
              </button>
              <button
                type="button"
                onClick={() => decide('accepted')}
                className="min-h-11 bg-accent-solid px-6 py-2.5 font-label-caps text-label-caps uppercase tracking-[0.16em] text-on-accent transition-all duration-500 ease-luxe hover:brightness-110"
              >
                {t('Aceptar', 'Accept')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
