import { useLanguage } from '@/i18n/language'
import { cn } from '@/lib/utils'

/**
 * Interruptor ES / EN.
 *
 * Se dibuja como un par de segmentos en lugar de un botón que alterna, para
 * que el idioma activo se vea de un vistazo sin tener que deducirlo. Los dos
 * son <button> reales: el activo queda `aria-pressed` y deshabilitado, así que
 * un lector de pantalla anuncia cuál está seleccionado.
 *
 * `variant="compact"` es la versión del menú móvil, con más área táctil.
 */
export function LanguageToggle({ className, variant = 'default' }) {
  const { lang, setLang } = useLanguage()
  const compact = variant === 'compact'

  const options = [
    { code: 'es', short: 'ES', name: 'Español' },
    { code: 'en', short: 'EN', name: 'English' },
  ]

  return (
    <div
      className={cn(
        'inline-flex items-center border border-surface-variant',
        compact ? 'w-full' : '',
        className,
      )}
      role="group"
      aria-label={lang === 'es' ? 'Idioma del sitio' : 'Site language'}
    >
      {options.map((option) => {
        const active = lang === option.code

        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            disabled={active}
            aria-pressed={active}
            /*
              El nombre completo del idioma va en aria-label porque "ES" y "EN"
              sueltos no se entienden bien leídos en voz alta.
            */
            aria-label={option.name}
            title={option.name}
            className={cn(
              'font-label-caps text-label-sm uppercase tracking-[0.14em]',
              'transition-colors duration-300 ease-luxe',
              compact ? 'flex-1 px-4 py-3 text-center' : 'px-3 py-1.5',
              active
                ? 'cursor-default bg-accent-solid text-on-accent'
                : 'cursor-pointer text-on-surface-variant hover:text-accent',
            )}
          >
            {option.short}
          </button>
        )
      })}
    </div>
  )
}
