import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Mail, Phone, MapPin, Clock, Check, Loader2 } from 'lucide-react'
import { PageHero, Section } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'
import { STUDIO, SERVICES } from '@/data/content'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

/*
  El valor guardado es siempre el texto en español: es el que lee el estudio en
  el correo, aunque la persona haya navegado en inglés.
*/
const BUDGETS = [
  { es: 'Menos de $15,000 MXN', en: 'Under $15,000 MXN' },
  { es: '$15,000 – $40,000 MXN', en: '$15,000 – $40,000 MXN' },
  { es: '$40,000 – $100,000 MXN', en: '$40,000 – $100,000 MXN' },
  { es: 'Más de $100,000 MXN', en: 'Over $100,000 MXN' },
  { es: 'Aún no lo sé', en: 'I am not sure yet' },
]

const TIMELINES = [
  { es: 'Urgente', en: 'Urgent' },
  { es: 'En 1 a 3 meses', en: 'In 1 to 3 months' },
  { es: 'Solo estoy explorando', en: 'Just exploring' },
]

const PROJECT_TYPES = [
  ...SERVICES.map((s) => s.title),
  { es: 'Otro / no estoy seguro', en: 'Other / not sure' },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/*
  Se construye por idioma porque `address` y `hours` son textos traducidos y
  las etiquetas cambian; el resto de valores (correo, teléfono) no.
*/
const details = (lang) => [
  {
    icon: Mail,
    key: 'email',
    label: { es: 'Email', en: 'Email' }[lang],
    value: STUDIO.email,
    href: `mailto:${STUDIO.email}`,
  },
  {
    icon: Phone,
    key: 'phone',
    label: { es: 'Teléfono', en: 'Phone' }[lang],
    value: STUDIO.phone,
    href: `tel:${STUDIO.phone.replace(/\s/g, '')}`,
  },
  {
    icon: MapPin,
    key: 'address',
    label: { es: 'Dónde estamos', en: 'Where we are' }[lang],
    value: pick(STUDIO.address, lang),
  },
  {
    icon: Clock,
    key: 'hours',
    label: { es: 'Horario', en: 'Opening hours' }[lang],
    value: pick(STUDIO.hours, lang),
  },
]

function Field({ label, error, children, required }) {
  return (
    <label className="flex flex-col gap-2.5">
      <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </span>
      {children}
      {error && (
        <span role="alert" className="font-label-caps text-label-sm text-error">
          {error}
        </span>
      )}
    </label>
  )
}

/* Casillas y radios nativos con aspecto de etiqueta seleccionable. */
function Choices({ legend, type, name, options, selected, onChange, lang }) {
  return (
    <fieldset>
      <legend className="mb-3 font-label-caps text-label-caps uppercase text-on-surface-variant">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label
            key={option.es}
            className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 border border-surface-variant bg-surface-container-low/50 px-4 py-2.5 font-body-md text-[0.94rem] text-on-surface transition-colors duration-300 hover:border-accent/50 has-checked:border-accent has-checked:bg-accent/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            <input
              type={type}
              name={name}
              value={option.es}
              checked={selected.includes(option.es)}
              onChange={onChange}
              className="size-4 accent-accent"
            />
            {pick(option, lang)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const inputStyles = (hasError) =>
  cn(
    'w-full border bg-surface-container-low/50 px-4 py-3.5 font-body-md text-[0.97rem] text-on-surface',
    'transition-colors duration-300 outline-none',
    'placeholder:text-outline/50',
    hasError
      ? 'border-error/60 focus:border-error'
      : 'border-surface-variant focus:border-accent/70',
  )

export default function Contacto() {
  const prefersReduced = usePrefersReducedMotion()
  const { lang } = useLanguage()
  const t = useT()
  const m = meta('contacto', lang)
  const DETAILS = details(lang)
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [errors, setErrors] = useState({})
  const [sendError, setSendError] = useState(null)
  // Honeypot: invisible para las personas, tentador para los bots.
  const [honeypot, setHoneypot] = useState('')
  // /contacto?servicio=<slug> llega con ese servicio ya marcado.
  const [params] = useSearchParams()
  const [values, setValues] = useState(() => ({
    name: '',
    email: '',
    company: '',
    services: SERVICES.filter((s) => s.slug === params.get('servicio')).map((s) => s.title.es),
    budget: '',
    timeline: '',
    message: '',
  }))

  const update = (key) => (event) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }))
    // Clear the error for a field as soon as the user edits it.
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const toggleService = (event) => {
    const { value, checked } = event.target
    setValues((prev) => ({
      ...prev,
      services: checked
        ? [...prev.services, value]
        : prev.services.filter((s) => s !== value),
    }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim())
      next.name = t('Necesitamos tu nombre.', 'We need your name.')
    if (!values.email.trim())
      next.email = t(
        'Necesitamos un email para responderte.',
        'We need an email address to reply to you.',
      )
    else if (!EMAIL_RE.test(values.email.trim()))
      next.email = t(
        'Ese email no parece válido.',
        'That email address does not look valid.',
      )
    if (!values.message.trim())
      next.message = t(
        'Cuéntanos algo del proyecto, aunque sea breve.',
        'Tell us something about the project, even briefly.',
      )
    else if (values.message.trim().length < 20)
      next.message = t(
        'Un poco más de contexto nos ayuda (mínimo 20 caracteres).',
        'A little more context helps (minimum 20 characters).',
      )
    return next
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid)?.focus()
      return
    }

    /*
      Envio real contra public/contact.php, que en Hostinger se sirve desde la
      raiz del dominio. El backend revalida todo: la validacion de arriba solo
      existe para dar feedback inmediato, no es la que protege el buzon.
    */
    setStatus('sending')
    setSendError(null)

    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // `lang` solo sirve para que el correo indique en qué idioma escribió la persona.
        body: JSON.stringify({
          ...values,
          service: values.services.join(', '),
          website: honeypot,
          lang,
        }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.ok) {
        // 422 devuelve errores por campo; cualquier otro fallo es un mensaje general.
        if (data.errors) {
          setErrors(data.errors)
          setStatus('idle')
          return
        }
        throw new Error(
          data.error || t('No pudimos enviar el mensaje.', 'We could not send your message.'),
        )
      }

      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setSendError(
        err instanceof TypeError
          ? t(
              `No hay conexión con el servidor. Escríbenos a ${STUDIO.email}.`,
              `There is no connection to the server. Please write to us at ${STUDIO.email}.`,
            )
          : err.message,
      )
    }
  }

  return (
    <>
      <Seo
        title={m.title}
        description={m.description}
      />

      <PageHero
        eyebrow={t('Contacto', 'Contact')}
        title={t(
          'Cuéntanos qué tienes en mente.',
          'Tell us what you have in mind.',
        )}
        accentWords={t(['mente.'], ['mind.'])}
        description={t(
          'Respondemos en menos de 24 horas hábiles. Y si vemos que no somos el equipo ideal para lo que necesitas, con gusto te orientamos hacia quien pueda ayudarte mejor.',
          'We reply within 24 working hours. And if we see that we are not the right team for what you need, we are glad to point you towards someone who can help you better.',
        )}
      />

      <Section divider={false} className="pt-0 md:pt-0">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Form */}
          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                className="border border-accent/30 bg-accent/5 p-10 text-center md:p-14"
                role="status"
              >
                <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
                  <Check size={24} className="text-accent" aria-hidden="true" />
                </div>
                <h2 className="font-headline-md text-2xl tracking-tight">
                  {t('Mensaje recibido', 'Message received')}
                </h2>
                <p className="mx-auto mt-4 max-w-md font-body-md text-body-md text-outline text-pretty">
                  {t('Gracias', 'Thank you')},{' '}
                  {values.name.split(' ')[0] || t('de nuevo', 'again')}.{' '}
                  {t('Te escribiremos a', 'We will write to you at')}{' '}
                  <span className="text-on-surface">{values.email}</span>{' '}
                  {t('en menos de 24 horas hábiles.', 'within 24 working hours.')}
                </p>
              </motion.div>
            ) : (
              <Reveal>
                <form onSubmit={handleSubmit} noValidate className="relative flex flex-col gap-7">
                  {/*
                    Trampa antispam: fuera de pantalla y sin foco por tabulador,
                    asi que nadie la ve ni la puede rellenar sin querer. Si llega
                    con contenido, contact.php descarta el envio en silencio.
                  */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      {t('No rellenar', 'Do not fill in')}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </label>
                  </div>

                  <Choices
                    legend={t('¿Qué necesitas? (puedes elegir varios)', 'What do you need? (pick any)')}
                    type="checkbox"
                    name="services"
                    options={PROJECT_TYPES}
                    selected={values.services}
                    onChange={toggleService}
                    lang={lang}
                  />

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <Field label={t('Nombre', 'Name')} required error={errors.name}>
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={update('name')}
                        placeholder={t('Tu nombre', 'Your name')}
                        aria-invalid={Boolean(errors.name)}
                        className={inputStyles(errors.name)}
                      />
                    </Field>

                    <Field label={t('Email', 'Email')} required error={errors.email}>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={update('email')}
                        placeholder={t('tu@empresa.com', 'you@company.com')}
                        aria-invalid={Boolean(errors.email)}
                        className={inputStyles(errors.email)}
                      />
                    </Field>
                  </div>

                  <Field label={t('Empresa', 'Company')}>
                    <input
                      type="text"
                      name="company"
                      autoComplete="organization"
                      value={values.company}
                      onChange={update('company')}
                      placeholder={t('Opcional', 'Optional')}
                      className={inputStyles(false)}
                    />
                  </Field>

                  <Field
                    label={t('Sobre el proyecto', 'About the project')}
                    required
                    error={errors.message}
                  >
                    <textarea
                      name="message"
                      rows={6}
                      value={values.message}
                      onChange={update('message')}
                      placeholder={t(
                        'Qué necesitas, para cuándo, y cualquier contexto que nos ayude a entender el reto.',
                        'What you need, by when, and any context that helps us understand the challenge.',
                      )}
                      aria-invalid={Boolean(errors.message)}
                      className={cn(inputStyles(errors.message), 'resize-y')}
                    />
                  </Field>

                  <Choices
                    legend={t('Presupuesto estimado (opcional)', 'Estimated budget (optional)')}
                    type="radio"
                    name="budget"
                    options={BUDGETS}
                    selected={[values.budget]}
                    onChange={update('budget')}
                    lang={lang}
                  />

                  <Choices
                    legend={t('¿Para cuándo? (opcional)', 'When do you need it? (optional)')}
                    type="radio"
                    name="timeline"
                    options={TIMELINES}
                    selected={[values.timeline]}
                    onChange={update('timeline')}
                    lang={lang}
                  />

                  {sendError && (
                    <p
                      role="alert"
                      className="border border-error/40 bg-error/5 px-4 py-3 font-body-md text-[0.92rem] text-error"
                    >
                      {sendError}
                    </p>
                  )}

                  <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className={cn(
                        'group inline-flex min-w-52 items-center justify-center gap-3 px-10 py-4',
                        'bg-accent-solid font-label-caps text-label-caps uppercase tracking-[0.18em] text-on-accent',
                        'transition-all duration-500 ease-luxe hover:brightness-110 active:scale-[0.98]',
                        'disabled:pointer-events-none disabled:opacity-70',
                      )}
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                          {t('Enviando', 'Sending')}
                        </>
                      ) : (
                        <>
                          {t('Enviar mensaje', 'Send message')}
                          <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                          >
                            &rarr;
                          </span>
                        </>
                      )}
                    </button>
                    <p className="font-label-caps text-label-sm text-outline/70">
                      {t('Los campos con', 'Fields marked with')}{' '}
                      <span className="text-accent">*</span>{' '}
                      {t('son obligatorios.', 'are required.')}
                    </p>
                  </div>
                </form>
              </Reveal>
            )}
          </div>

          {/* Contact details */}
          <div className="lg:col-span-5">
            {/*
              Encabezado real (no un <p> con pinta de titulo): da a la columna
              una entrada en el arbol de encabezados, que es como los lectores
              de pantalla saltan entre bloques.
            */}
            <Reveal>
              <h2 className="mb-8 font-headline-md text-xl tracking-tight">
                {t('Datos de contacto', 'Contact details')}
              </h2>
            </Reveal>

            <RevealGroup className="flex flex-col" stagger={0.09}>
              {DETAILS.map((detail) => {
                const Icon = detail.icon
                return (
                  <RevealItem
                    key={detail.key}
                    className="flex items-start gap-5 border-b border-white/6 py-6 first:border-t first:border-white/6"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-accent/25 bg-accent/8">
                      <Icon size={16} className="text-accent" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col gap-1.5">
                      <span className="font-label-caps text-label-caps uppercase text-outline/60">
                        {detail.label}
                      </span>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="font-body-md text-[0.97rem] text-on-surface transition-colors hover:text-accent"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <span className="font-body-md text-[0.97rem] leading-relaxed text-on-surface">
                          {detail.value}
                        </span>
                      )}
                    </span>
                  </RevealItem>
                )
              })}
            </RevealGroup>

            <Reveal delay={0.2} className="mt-10">
              <h3 className="mb-5 font-label-caps text-label-caps uppercase text-on-surface">
                {t('Síguenos', 'Follow us')}
              </h3>
              <SocialLinks variant="boxed" />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  )
}
