import { createContext, useCallback, useContext } from 'react'

/*
  El contexto y los hooks viven aparte del provider a proposito: un archivo que
  exporta un componente y ademas otras cosas rompe el Fast Refresh de Vite en
  desarrollo (avisa react/only-export-components). Aqui no hay componentes, asi
  que el provider puede vivir tranquilo en su propio archivo.
*/

export const LANGUAGES = [
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'en', label: 'English', short: 'EN' },
]

export const LanguageContext = createContext(null)

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return ctx
}

/**
 * Elige entre dos valores según el idioma activo.
 *
 *   const t = useT()
 *   t('Hablemos', "Let's talk")
 *
 * Se prefiere esto a un diccionario de claves porque el texto en español queda
 * a la vista en el propio componente: se lee el JSX y se entiende qué dice.
 */
export function useT() {
  const { lang } = useLanguage()
  return useCallback((es, en) => (lang === 'en' && en !== undefined ? en : es), [lang])
}

/**
 * Selecciona el idioma dentro de un objeto de contenido traducido.
 * Los datos de content.js guardan `{ es: '...', en: '...' }` en los campos de
 * texto; esto devuelve la variante correcta y tolera strings sin traducir.
 */
export function pick(field, lang) {
  if (field && typeof field === 'object' && !Array.isArray(field)) {
    return field[lang] ?? field.es ?? ''
  }
  return field
}
