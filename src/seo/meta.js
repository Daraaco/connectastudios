/*
  Textos SEO de cada página, en los dos idiomas.

  Viven aquí y no dentro de cada componente para poder revisarlos de un vistazo:
  los títulos compiten entre sí en Google, y verlos juntos es la única forma de
  detectar que dos páginas están pujando por lo mismo.

  Criterios aplicados:
  - `title`: 50-60 caracteres. El nombre del estudio lo añade <Seo> al final,
    así que aquí va sólo la parte propia de la página.
  - `description`: 150-160 caracteres. Es el texto del resultado de búsqueda:
    describe lo que la persona va a encontrar e invita a entrar, sin repetir
    el título palabra por palabra.
  - Cada página apunta a términos distintos para no competir consigo misma.
*/

export const META = {
  home: {
    es: {
      title: 'Agencia de diseño y desarrollo web en Saltillo',
      description:
        'Agencia de diseño y desarrollo web en Saltillo, Monterrey y todo México: sitios web, apps, realidad virtual, chatbots de WhatsApp y SEO. Cuéntanos tu proyecto.',
    },
    en: {
      title: 'Web design and development agency in Mexico',
      description:
        'Web design and development agency in Saltillo, Monterrey and across Mexico: websites, apps, virtual reality, WhatsApp chatbots and SEO. Tell us your project.',
    },
  },
  servicios: {
    es: {
      title: 'Desarrollo web, apps, VR, AR y chatbots en México',
      description:
        'Desarrollo web, aplicaciones móviles, e-commerce, identidad de marca, SEO local, realidad virtual y aumentada y chatbots por WhatsApp. Mira qué incluye cada servicio.',
    },
    en: {
      title: 'Web development, apps, VR, AR and chatbots in Mexico',
      description:
        'Web development, mobile apps, e-commerce, brand identity, local SEO, virtual and augmented reality and WhatsApp chatbots. See what each service includes.',
    },
  },

  /*
    Páginas locales. Compiten por búsquedas con intención geográfica, así que
    el topónimo va al principio del título: es lo que Google recorta menos y lo
    que la persona reconoce primero en la lista de resultados.
  */
  'agencia-diseno-web-saltillo': {
    es: {
      title: 'Agencia de diseño web en Saltillo, Coahuila',
      description:
        'Agencia de diseño y desarrollo web en Saltillo: páginas web, tiendas en línea, apps y chatbots de WhatsApp. Atendemos Ramos Arizpe, Arteaga y toda la región.',
    },
    en: {
      title: 'Web design agency in Saltillo, Coahuila',
      description:
        'Web design and development agency in Saltillo: websites, online stores, apps and WhatsApp chatbots. We serve Ramos Arizpe, Arteaga and the wider region.',
    },
  },
  'agencia-diseno-web-monterrey': {
    es: {
      title: 'Agencia de diseño web para Monterrey y Nuevo León',
      description:
        'Diseño y desarrollo web para empresas de Monterrey, San Pedro y el área metropolitana: sitios, plataformas a medida, realidad virtual y chatbots de WhatsApp.',
    },
    en: {
      title: 'Web design agency for Monterrey and Nuevo León',
      description:
        'Web design and development for companies in Monterrey, San Pedro and the metro area: websites, custom platforms, virtual reality and WhatsApp chatbots.',
    },
  },
  proyectos: {
    es: {
      title: 'Proyectos y casos de estudio',
      description:
        'Sitios web y plataformas que hemos construido: el reto del que partió cada cliente, la solución que diseñamos juntos y cómo quedó el resultado final.',
    },
    en: {
      title: 'Projects and case studies',
      description:
        'Websites and platforms we have built: the challenge each client came with, the solution we designed together and how the final result turned out.',
    },
  },
  proceso: {
    es: {
      title: 'Nuestro proceso, paso a paso',
      description:
        'Descubrimiento, diseño, desarrollo y lanzamiento. Cuatro fases con entregables claros, plazos definidos y acceso a lo que construimos desde el primer día.',
    },
    en: {
      title: 'How we work: our process step by step',
      description:
        'Discovery, design, development and launch. Four phases with clear deliverables, defined timelines and access to what we build from day one.',
    },
  },
  estudio: {
    es: {
      title: 'El estudio: quiénes somos y cómo trabajamos',
      description:
        'Estudio digital con base en Saltillo, Coahuila, que trabaja con clientes en Monterrey y toda la República. Pocos proyectos a la vez, para atenderlos de verdad.',
    },
    en: {
      title: 'The studio: who we are and how we work',
      description:
        'We are a digital studio based in Saltillo, Coahuila, Mexico. We take on few projects at a time so we can give each one real attention.',
    },
  },
  contacto: {
    es: {
      title: 'Contacto: cuéntanos tu proyecto',
      description:
        'Escríbenos y respondemos en menos de 24 horas hábiles. Atendemos Saltillo, Monterrey y el resto de México. Valoramos juntos por dónde empezar, sin compromiso.',
    },
    en: {
      title: 'Contact: tell us about your project',
      description:
        'Write to us and we reply within 24 working hours. Tell us what you need and we will work out where to start together, no strings attached.',
    },
  },
  privacidad: {
    es: {
      title: 'Aviso de privacidad',
      description:
        'Qué datos personales recogemos a través de este sitio, para qué los usamos, cuánto tiempo los conservamos y cómo puedes ejercer tus derechos ARCO.',
    },
    en: {
      title: 'Privacy notice',
      description:
        'What personal data we collect through this site, what we use it for, how long we keep it and how you can exercise your rights over it.',
    },
  },
  cookies: {
    es: {
      title: 'Política de cookies',
      description:
        'Este sitio no usa analítica ni cookies de publicidad. Aquí te explicamos las dos cookies técnicas que sí guardamos y cómo cambiar tu decisión.',
    },
    en: {
      title: 'Cookie policy',
      description:
        'This site uses no analytics and no advertising cookies. Here we explain the two technical cookies we do store and how to change your choice.',
    },
  },
  'aviso-legal': {
    es: {
      title: 'Aviso legal',
      description:
        'Condiciones de uso de este sitio web, datos identificativos del titular, propiedad intelectual y legislación aplicable.',
    },
    en: {
      title: 'Legal notice',
      description:
        'Terms of use for this website, identifying details of the owner, intellectual property and governing law.',
    },
  },
  notFound: {
    es: {
      title: 'Página no encontrada',
      description:
        'La página que buscas no existe o se movió de sitio. Desde el inicio puedes llegar a todo lo demás.',
    },
    en: {
      title: 'Page not found',
      description:
        'The page you are looking for does not exist or has moved. From the home page you can reach everything else.',
    },
  },
}

/** Devuelve `{ title, description }` de una página en el idioma activo. */
export function meta(key, lang) {
  const entry = META[key]
  if (!entry) return {}
  return entry[lang] ?? entry.es
}
