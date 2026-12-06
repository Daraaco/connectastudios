import { useCallback, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from '@/i18n/language'

/*
  Idioma del sitio. Dos reglas que vienen del encargo y conviene no perder:

  1. La primera carga SIEMPRE es en español, sin importar el idioma del
     navegador. Por eso no se consulta `navigator.language` en ningún momento:
     el estado inicial es 'es' fijo.

  2. La elección se recuerda solo durante la sesión de la pestaña
     (`sessionStorage`, no `localStorage`). Así, quien cambia a inglés puede
     navegar por el sitio sin que se le reinicie en cada página, pero una
     visita nueva vuelve a arrancar en español como se pidió.
*/

const STORAGE_KEY = 'connectastudio:lang'

export function LanguageProvider({ children }) {
  // Arranca en español SIEMPRE. La preferencia guardada se aplica después, en
  // el efecto de abajo, para que el primer render sea siempre español.
  const [lang, setLangState] = useState('es')

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved === 'en') setLangState('en')
    } catch {
      // sessionStorage puede fallar en modo privado; el español por defecto ya
      // es una salida válida, así que no hay nada que recuperar.
    }
  }, [])

  // Mantiene <html lang> sincronizado: es lo que leen los lectores de pantalla
  // y los traductores automáticos para pronunciar bien el texto.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      sessionStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Si no se puede guardar, el cambio sigue siendo válido en memoria.
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'es' ? 'en' : 'es')
  }, [lang, setLang])

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, isES: lang === 'es' }),
    [lang, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
