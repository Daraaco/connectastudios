import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { Check, ArrowRight, MapPin } from 'lucide-react'
import { PageHero, Section, SectionHeading } from '@/components/sections/Section'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Magnetic } from '@/components/motion/Magnetic'
import AttractButton from '@/components/kokonutui/attract-button'
import { city } from '@/data/ciudades'
import { SERVICES, STUDIO } from '@/data/content'
import { useLanguage, useT, pick } from '@/i18n/language'
import { Seo, SITE_URL } from '@/seo/Seo'
import { meta } from '@/seo/meta'

/*
  Página local por ciudad (/agencia-diseno-web-saltillo, .../monterrey).

  Existe para poder competir por búsquedas con intención geográfica
  ("agencia de diseño web en Monterrey"), que la portada no puede ganar:
  una sola página no rankea bien para dos ciudades a la vez.

  El contenido —incluidas las FAQ— vive en src/data/ciudades.js y es distinto
  en cada ciudad a propósito. Ver la cabecera de ese archivo.
*/

const SCRIPT_ID = 'connectastudio-jsonld-ciudad'

/*
  JSON-LD propio de la página, aparte del global de StructuredData.jsx.

  Dos piezas:
  - BreadcrumbList: sitúa la página como hija de la portada, de modo que en el
    resultado de búsqueda se vea la ruta y no una URL suelta.
  - El negocio: si la ciudad tiene sede real se emite LocalBusiness con
    dirección; si no, se emite el mismo negocio de Saltillo con `areaServed`
    apuntando a esa ciudad. Nunca una dirección inventada.
  - FAQPage con las preguntas propias de la ciudad.
*/
function buildGraph(entry, lang) {
  const isES = lang === 'es'
  const url = `${SITE_URL}/${entry.slug}`

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isES ? 'Inicio' : 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${isES ? 'Agencia de diseño web en' : 'Web design agency in'} ${entry.city}`,
        item: url,
      },
    ],
  }

  const business = {
    '@type': 'ProfessionalService',
    '@id': `${url}#business`,
    name: `${STUDIO.name} — ${entry.city}`,
    url,
    email: STUDIO.email,
    // E.164: el formato que Google espera en datos estructurados.
    telephone: `+${STUDIO.whatsapp}`,
    parentOrganization: { '@id': `${SITE_URL}/#business` },
    description: pick(entry.intro, lang),
    priceRange: '$$',
    /*
      La dirección postal SOLO se declara donde el estudio existe físicamente.
      En Monterrey se omite y la ciudad viaja en `areaServed`.
    */
    ...(entry.hasAddress
      ? {
          address: {
            '@type': 'PostalAddress',
            addressLocality: entry.city,
            addressRegion: entry.region,
            addressCountry: 'MX',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: entry.geo.lat,
            longitude: entry.geo.lng,
          },
        }
      : {}),
    areaServed: [
      { '@type': 'City', name: entry.city },
      { '@type': 'AdministrativeArea', name: entry.region },
      ...entry.areas.map((name) => ({ '@type': 'Place', name })),
    ],
  }

  const faq = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: entry.faq.map((item) => ({
      '@type': 'Question',
      name: pick(item.q, lang),
      acceptedAnswer: { '@type': 'Answer', text: pick(item.a, lang) },
    })),
  }

  return { '@context': 'https://schema.org', '@graph': [breadcrumb, business, faq] }
}

export default function Ciudad({ slug: slugProp }) {
  /*
    El slug puede venir por prop (cada ciudad tiene su propia <Route> para que
    la URL sea legible) o por parámetro. Se aceptan ambos.
  */
  const params = useParams()
  const slug = slugProp ?? params.slug
  const entry = city(slug)
  const { lang } = useLanguage()
  const t = useT()

  /*
    El JSON-LD se monta y se retira con la página: si se quedara al navegar a
    otra ruta, Google leería las FAQ de Monterrey en /contacto.
  */
  useEffect(() => {
    if (!entry) return
    let script = document.getElementById(SCRIPT_ID)
    if (!script) {
      script = document.createElement('script')
      script.id = SCRIPT_ID
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(buildGraph(entry, lang))

    return () => {
      document.getElementById(SCRIPT_ID)?.remove()
    }
  }, [entry, lang])

  // Slug desconocido: a la portada, en vez de renderizar una página vacía.
  if (!entry) return <Navigate to="/" replace />

  const m = meta(entry.slug, lang)

  return (
    <>
      <Seo title={m.title} description={m.description} />

      <PageHero
        eyebrow={pick(entry.eyebrow, lang)}
        title={pick(entry.title, lang)}
        accentWords={pick(entry.accentWords, lang)}
        description={pick(entry.intro, lang)}
      >
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Magnetic strength={0.2}>
            <AttractButton to="/contacto">
              {t('Cuéntanos tu proyecto', 'Tell us about your project')}
            </AttractButton>
          </Magnetic>
          <Link
            to="/proyectos"
            className="group inline-flex items-center justify-center gap-2 border border-outline/25 px-8 py-4 font-label-caps text-label-caps uppercase text-on-surface transition-all duration-500 ease-luxe hover:border-accent/70 hover:text-accent"
          >
            {t('Ver proyectos', 'See projects')}
            <ArrowRight
              size={14}
              className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
            />
          </Link>
        </div>
      </PageHero>

      {/* Texto propio de la ciudad: es lo que la separa de un duplicado. */}
      <Section divider={false} className="pt-0 md:pt-0">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <h2 className="font-headline-lg text-headline-lg tracking-tight text-balance">
              {pick(entry.marketTitle, lang)}
            </h2>
            {pick(entry.market, lang).map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="mt-6 font-body-lg text-[1.05rem] leading-relaxed text-outline text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.15}>
            <div className="border border-surface-variant p-9">
              <h2 className="flex items-center gap-3 font-headline-md text-xl tracking-tight">
                <MapPin size={18} className="text-accent" aria-hidden="true" />
                {pick(entry.areasTitle, lang)}
              </h2>
              <ul className="mt-7 flex flex-col gap-3.5">
                {entry.areas.map((area) => (
                  <li key={area} className="flex items-start gap-3">
                    <Check
                      size={15}
                      className="mt-1 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="font-body-md text-[0.97rem] text-outline">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-white/6 pt-6 font-body-md text-[0.92rem] leading-relaxed text-outline/70 text-pretty">
                {entry.hasAddress
                  ? t(
                      `Sede del estudio en ${entry.city}, ${entry.region}. Atendemos con cita previa.`,
                      `Studio based in ${entry.city}, ${entry.region}. We work by appointment.`,
                    )
                  : t(
                      `Atendemos ${entry.city} desde nuestra sede en ${pick(STUDIO.city, 'es')}. No tenemos oficina aquí, y preferimos decirlo.`,
                      `We serve ${entry.city} from our base in ${pick(STUDIO.city, 'en')}. We have no office here, and we would rather say so.`,
                    )}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Servicios: enlaces internos hacia /servicios, que es la página fuerte. */}
      <Section className="bg-surface-container-lowest/70">
        <SectionHeading
          eyebrow={t('Servicios', 'Services')}
          title={t(
            `En qué te podemos acompañar en ${entry.city}.`,
            `How we can help you in ${entry.city}.`,
          )}
          accentWords={[`${entry.city}.`]}
          description={t(
            'Combinamos estos servicios según lo que el proyecto necesite. Cada uno lleva a su explicación completa.',
            'We combine these services according to what the project needs. Each one links to its full explanation.',
          )}
        />

        <RevealGroup
          className="mt-16 grid grid-cols-1 gap-px border border-surface-variant bg-surface-variant sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
        >
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <RevealItem key={service.slug} className="bg-surface-container-low/60">
                <Link
                  to={`/servicios#${service.slug}`}
                  className="group flex h-full flex-col p-9 transition-colors duration-500 ease-luxe hover:bg-surface-container-low"
                >
                  <Icon
                    size={20}
                    strokeWidth={1.5}
                    className="text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-headline-md text-lg tracking-tight transition-colors duration-300 group-hover:text-accent">
                    {pick(service.title, lang)}
                  </h3>
                  <p className="mt-3 font-body-md text-[0.92rem] leading-relaxed text-outline text-pretty">
                    {pick(service.summary, lang)}
                  </p>
                </Link>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Section>

      {/* FAQ local — alimenta el FAQPage del JSON-LD de arriba. */}
      <Section>
        <SectionHeading
          eyebrow={t('Preguntas frecuentes', 'FAQ')}
          title={t(
            `Dudas sobre trabajar con nosotros en ${entry.city}.`,
            `Questions about working with us in ${entry.city}.`,
          )}
          accentWords={[`${entry.city}.`]}
        />

        <RevealGroup className="mt-14 flex flex-col" stagger={0.08}>
          {entry.faq.map((item, index) => (
            <RevealItem
              key={item.q.es}
              className="border-b border-white/6 first:border-t first:border-white/6"
            >
              <details className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-headline-md text-lg tracking-tight text-on-surface transition-colors hover:text-accent md:text-xl [&::-webkit-details-marker]:hidden">
                  {pick(item.q, lang)}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center border border-accent/30 text-xl leading-none text-accent transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mb-7 max-w-prose font-body-md text-[0.97rem] leading-relaxed text-outline text-pretty">
                  {pick(item.a, lang)}
                </p>
              </details>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* CTA + enlace cruzado a la otra ciudad. */}
      <Section>
        <Reveal className="flex flex-col items-start justify-between gap-10 border border-surface-variant p-10 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="font-headline-lg text-3xl tracking-tight text-balance md:text-4xl">
              {t(
                `¿Empezamos algo en ${entry.city}?`,
                `Shall we start something in ${entry.city}?`,
              )}
            </h2>
            <p className="mt-4 max-w-xl font-body-lg text-body-lg text-outline text-pretty">
              {t(
                'Cuéntanos qué necesitas y respondemos en menos de 24 horas hábiles, sin compromiso.',
                'Tell us what you need and we reply within 24 working hours, no strings attached.',
              )}
            </p>
          </div>
          <Magnetic strength={0.2}>
            <AttractButton to="/contacto">
              {t('Hablemos', "Let's talk")}
            </AttractButton>
          </Magnetic>
        </Reveal>
      </Section>
    </>
  )
}
