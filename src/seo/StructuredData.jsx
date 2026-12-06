import { useEffect } from 'react'
import { STUDIO, SERVICES, FAQ } from '@/data/content'
import { useLanguage } from '@/i18n/language'
import { SITE_URL } from '@/seo/Seo'

/*
  Datos estructurados (JSON-LD, schema.org).

  Es la ficha que Google lee para entender QUÉ es este sitio: un estudio de
  diseño y desarrollo, dónde está, cómo contactarlo y qué servicios ofrece.
  Sin esto Google tiene que deducirlo del texto; con esto puede mostrar
  resultados enriquecidos y asociar el sitio a la marca.

  Se inyecta un único <script> que se reemplaza al cambiar de idioma, en vez de
  acumular uno por render.
*/

const SCRIPT_ID = 'connectastudio-jsonld'

function buildGraph(lang) {
  const isES = lang === 'es'

  /*
    ProfessionalService hereda de LocalBusiness: es el tipo correcto para un
    estudio con dirección física que además presta servicios a distancia.
  */
  const business = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: STUDIO.name,
    url: SITE_URL,
    email: STUDIO.email,
    // E.164 (+528135212365): el formato que Google espera en datos estructurados.
    telephone: `+${STUDIO.whatsapp}`,
    image: `${SITE_URL}/img/studio/office.jpg`,
    description: isES
      ? 'Estudio digital de diseño, desarrollo web, aplicaciones, realidad virtual y aumentada, chatbots por WhatsApp y marketing digital.'
      : 'Digital studio for design, web development, apps, virtual and augmented reality, WhatsApp chatbots and digital marketing.',
    foundingDate: String(STUDIO.founded),
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Saltillo',
      addressRegion: 'Coahuila',
      addressCountry: 'MX',
    },
    // Saltillo, Coahuila. Ayuda a las búsquedas con intención local.
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 25.4232,
      longitude: -101.0053,
    },
    /*
      Zona de servicio, de lo más concreto a lo más amplio. Saltillo es donde
      está la sede (y por eso además tiene `address`); Monterrey y el resto se
      declaran SOLO como área atendida: el estudio no tiene oficina allí, y
      fingir una dirección es justo lo que hunde una ficha local.
    */
    areaServed: [
      { '@type': 'City', name: 'Saltillo' },
      { '@type': 'City', name: 'Ramos Arizpe' },
      { '@type': 'City', name: 'Arteaga' },
      { '@type': 'City', name: 'Monterrey' },
      { '@type': 'City', name: 'San Pedro Garza García' },
      { '@type': 'City', name: 'San Nicolás de los Garza' },
      { '@type': 'City', name: 'Guadalupe' },
      { '@type': 'City', name: 'Apodaca' },
      { '@type': 'AdministrativeArea', name: 'Coahuila' },
      { '@type': 'AdministrativeArea', name: 'Nuevo León' },
      { '@type': 'Country', name: 'México' },
      { '@type': 'Country', name: 'Venezuela' },
    ],
    // Atendemos en ambos idiomas; el sitio entero es bilingüe.
    knowsLanguage: ['es-MX', 'en'],
    currenciesAccepted: 'MXN',
    sameAs: [
      'https://github.com/connectastudios',
      'https://www.instagram.com/connectastudios/',
      'https://www.linkedin.com/company/connectastudio/',
      'https://www.facebook.com/profile.php?id=61593766538232',
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isES ? 'Servicios' : 'Services',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title[lang],
          description: service.summary[lang],
          url: `${SITE_URL}/servicios#${service.slug}`,
        },
      })),
    },
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: STUDIO.name,
    publisher: { '@id': `${SITE_URL}/#business` },
    inLanguage: isES ? 'es-MX' : 'en',
  }

  // Las preguntas frecuentes pueden aparecer desplegables en el resultado.
  const faq = {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q[lang],
      acceptedAnswer: { '@type': 'Answer', text: item.a[lang] },
    })),
  }

  return { '@context': 'https://schema.org', '@graph': [business, website, faq] }
}

export function StructuredData() {
  const { lang } = useLanguage()

  useEffect(() => {
    let script = document.getElementById(SCRIPT_ID)
    if (!script) {
      script = document.createElement('script')
      script.id = SCRIPT_ID
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(buildGraph(lang))
  }, [lang])

  return null
}
