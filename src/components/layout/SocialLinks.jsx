import { Mail } from 'lucide-react'
import { SOCIAL, whatsappUrl } from '@/data/content'
import {
  InstagramIcon,
  WhatsappIcon,
  LinkedinIcon,
  GithubIcon,
  FacebookIcon,
} from '@/components/icons/BrandIcons'
import { cn } from '@/lib/utils'
import { useLanguage, useT, pick } from '@/i18n/language'

const ICONS = {
  whatsapp: WhatsappIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  github: GithubIcon,
  facebook: FacebookIcon,
  mail: Mail,
}

/**
 * Lista de redes sociales, compartida por el pie y la página de contacto.
 *
 * Las cuentas marcadas como `pending` en content.js todavía no existen: se
 * pintan apagadas y como <span>, no como enlace, para no mandar a nadie a una
 * página rota. En cuanto tengan URL vuelven a ser enlaces sin tocar nada aquí.
 *
 * `variant="boxed"` son las cajas de la página de contacto; `variant="inline"`
 * es la lista compacta del pie.
 */
export function SocialLinks({ variant = 'inline', className }) {
  const boxed = variant === 'boxed'
  const { lang } = useLanguage()
  const t = useT()

  return (
    <ul
      className={cn(
        'flex flex-wrap',
        boxed ? 'gap-3' : 'gap-2',
        className,
      )}
    >
      {SOCIAL.map((item) => {
        const Icon = ICONS[item.icon] ?? Mail
        const label = pick(item.label, lang)
        // WhatsApp lleva un mensaje redactado, y ese sí cambia con el idioma.
        const href = item.localized ? whatsappUrl(lang) : item.href
        const pending = item.pending || !href

        const shared = cn(
          'inline-flex items-center gap-2.5 transition-all duration-500 ease-luxe',
          boxed
            ? 'border border-surface-variant px-4 py-3 font-label-caps text-label-sm'
            : 'py-1.5 pr-3 font-label-caps text-label-sm',
        )

        if (pending) {
          return (
            <li key={item.icon}>
              {/*
                Sin `href`: aún no hay cuenta. Se anuncia como "próximamente"
                para que quien use lector de pantalla sepa por qué no navega.
              */}
              <span
                className={cn(shared, 'cursor-default text-outline/35')}
                title={t('Próximamente', 'Coming soon')}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
                <span className="sr-only">
                  {' '}
                  {t('(próximamente)', '(coming soon)')}
                </span>
              </span>
            </li>
          )
        }

        const external = href.startsWith('http')

        return (
          <li key={item.icon}>
            <a
              href={href}
              {...(external
                ? { target: '_blank', rel: 'noreferrer noopener' }
                : {})}
              className={cn(
                shared,
                'text-outline hover:text-accent',
                boxed && 'hover:border-accent/50',
              )}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
