import {
  Code2,
  Smartphone,
  LineChart,
  PenTool,
  Search,
  ShoppingBag,
  Boxes,
  Scan,
  MessageCircle,
} from 'lucide-react'

/*
  CONTENIDO BILINGÜE
  ------------------
  Los campos de texto son objetos `{ es, en }`. Las páginas los resuelven con
  `pick(campo, lang)` de `@/i18n/language`, que devuelve la variante del
  idioma activo y cae al español si falta una traducción.

  Los campos que NO son texto visible (slug, icon, url, image, year, value)
  siguen siendo valores planos: no se traducen. Los `slug` en particular deben
  quedarse en español porque forman parte de las URLs (/proyectos/:slug), que
  son las mismas en ambos idiomas.
*/

/* ---------------------------------------------------------------- studio --- */

export const STUDIO = {
  name: 'Connectastudio',
  tagline: {
    es: 'Te acompañamos en diseño, tecnología e ideas que conectan.',
    en: 'We partner with you on design, technology and ideas that connect.',
  },
  founded: 2024,
  city: {
    es: 'Saltillo, Coahuila, México',
    en: 'Saltillo, Coahuila, Mexico',
  },
  region: { es: 'México y Venezuela', en: 'Mexico and Venezuela' },
  email: 'hola@connectastudio.com',
  phone: '+52 81 3521 2365',
  address: {
    es: 'Saltillo, Coahuila, México · Atendemos también en Venezuela y en remoto',
    en: 'Saltillo, Coahuila, Mexico · We also work in Venezuela and remotely',
  },
  hours: {
    es: 'Lunes a viernes, 9:00 – 18:00',
    en: 'Monday to Friday, 9:00 – 18:00',
  },
  // Solo digitos: es el formato que espera wa.me.
  whatsapp: '528135212365',
}

/*
  Enlace de WhatsApp con mensaje ya escrito, para que la persona solo tenga que
  pulsar enviar. `encodeURIComponent` deja el texto valido dentro de la URL
  (acentos y signos incluidos).

  Al ser bilingüe, el mensaje se arma según el idioma: quien navega en inglés
  debería escribir en inglés, no encontrarse un texto en español ya redactado.
*/
export const WHATSAPP_MESSAGE = {
  es: 'Hola, vi su sitio web y me gustaría saber más sobre sus servicios.',
  en: 'Hi, I saw your website and I would like to know more about your services.',
}

export const whatsappUrl = (
  lang = 'es',
  text = WHATSAPP_MESSAGE[lang] ?? WHATSAPP_MESSAGE.es,
) => `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(text)}`

// Enlace por defecto (español) para los usos que no dependen del idioma activo.
export const WHATSAPP_URL = whatsappUrl('es')

/*
  `icon` es el nombre del logo en components/icons/BrandIcons.jsx.
  `pending: true` marca las cuentas que aun se estan creando: se muestran
  apagadas y sin enlace, en vez de llevar a una pagina que no existe.
  Cuando tengas la URL, basta con ponerla y quitar `pending`.

  `label` no se traduce: son nombres propios de plataformas. La única excepción
  es "Correo", que sí es una palabra común.
*/
export const SOCIAL = [
  {
    label: { es: 'WhatsApp', en: 'WhatsApp' },
    icon: 'whatsapp',
    href: WHATSAPP_URL,
    localized: true,
  },
  {
    label: { es: 'Instagram', en: 'Instagram' },
    icon: 'instagram',
    href: 'https://www.instagram.com/connectastudios/',
  },
  {
    label: { es: 'Correo', en: 'Email' },
    icon: 'mail',
    href: `mailto:${STUDIO.email}`,
  },
  {
    label: { es: 'LinkedIn', en: 'LinkedIn' },
    icon: 'linkedin',
    href: 'https://www.linkedin.com/company/connectastudio/',
  },
  {
    label: { es: 'GitHub', en: 'GitHub' },
    icon: 'github',
    href: 'https://github.com/connectastudios',
  },
  {
    label: { es: 'Facebook', en: 'Facebook' },
    icon: 'facebook',
    href: 'https://www.facebook.com/profile.php?id=61593766538232',
  },
]

/* -------------------------------------------------------------- services --- */

export const SERVICES = [
  {
    slug: 'desarrollo-web',
    icon: Code2,
    title: { es: 'Desarrollo web', en: 'Web development' },
    summary: {
      es: 'Sitios rápidos y fáciles de mantener, pensados para acompañar el crecimiento de tu negocio.',
      en: 'Fast, maintainable websites built to grow alongside your business.',
    },
    description: {
      es: 'Nos gusta empezar entendiendo a quién le hablas y qué necesitas resolver. A partir de ahí construimos con React, Next.js o arquitecturas headless, y medimos Core Web Vitals antes y después para que veas el avance con datos, no con adjetivos.',
      en: 'We like to start by understanding who you are talking to and what you need to solve. From there we build with React, Next.js or headless architectures, and we measure Core Web Vitals before and after so you see progress in data, not adjectives.',
    },
    deliverables: {
      es: [
        'Arquitectura front-end y sistema de componentes',
        'Integración con CMS headless o Supabase',
        'Optimización de rendimiento y Core Web Vitals',
        'Analítica, SEO técnico y accesibilidad AA',
      ],
      en: [
        'Front-end architecture and component system',
        'Headless CMS or Supabase integration',
        'Performance and Core Web Vitals optimisation',
        'Analytics, technical SEO and AA accessibility',
      ],
    },
  },
  {
    slug: 'aplicaciones',
    icon: Smartphone,
    title: { es: 'Aplicaciones móviles', en: 'Mobile apps' },
    summary: {
      es: 'Apps que la gente entiende a la primera, acompañadas desde la idea hasta la tienda.',
      en: 'Apps people understand right away, guided from idea to app store.',
    },
    description: {
      es: 'Te acompañamos desde el primer prototipo hasta la publicación. Diseñamos flujos que se entienden sin manual y los llevamos a producción con React Native o Flutter, eligiendo juntos la opción que mejor encaje con tu equipo y tu presupuesto.',
      en: 'We walk with you from the first prototype to release. We design flows that need no manual and take them to production with React Native or Flutter, choosing together whichever option best fits your team and your budget.',
    },
    deliverables: {
      es: [
        'Prototipo navegable y pruebas con usuarios',
        'Desarrollo iOS y Android',
        'Publicación en App Store y Google Play',
        'Monitoreo de crashes y analítica de producto',
      ],
      en: [
        'Clickable prototype and user testing',
        'iOS and Android development',
        'App Store and Google Play release',
        'Crash monitoring and product analytics',
      ],
    },
  },
  {
    slug: 'estrategia',
    icon: LineChart,
    title: { es: 'Estrategia digital', en: 'Digital strategy' },
    summary: {
      es: 'Un plan de crecimiento claro, con métricas que puedes revisar y entender mes a mes.',
      en: 'A clear growth plan, with metrics you can review and understand month by month.',
    },
    description: {
      es: 'Definimos contigo a quién le hablas, con qué mensaje y en qué canal. Luego medimos y te lo contamos con transparencia: si un canal no está rindiendo, te lo decimos y proponemos a dónde mover ese esfuerzo.',
      en: 'We define with you who you are speaking to, with what message and on which channel. Then we measure and report openly: if a channel is not performing, we say so and suggest where to move that effort.',
    },
    deliverables: {
      es: [
        'Auditoría de canales y competencia',
        'Plan de contenidos y calendario editorial',
        'Campañas de paid media y retargeting',
        'Dashboard de métricas y reporte mensual',
      ],
      en: [
        'Channel and competitor audit',
        'Content plan and editorial calendar',
        'Paid media and retargeting campaigns',
        'Metrics dashboard and monthly report',
      ],
    },
  },
  {
    slug: 'identidad',
    icon: PenTool,
    title: { es: 'Identidad y branding', en: 'Identity and branding' },
    summary: {
      es: 'Una identidad coherente que tu equipo puede aplicar con confianza, en digital y en impreso.',
      en: 'A coherent identity your team can apply with confidence, in digital and in print.',
    },
    description: {
      es: 'Más allá del logo, construimos el sistema completo —tipografía, color, tono de voz y reglas de uso— y te lo explicamos con calma, para que tu equipo pueda aplicarlo con autonomía y sin depender de nosotros.',
      en: 'Beyond the logo, we build the complete system — typography, colour, tone of voice and usage rules — and we explain it calmly, so your team can apply it independently without relying on us.',
    },
    deliverables: {
      es: [
        'Territorio visual y concepto',
        'Logotipo y sistema de marca',
        'Manual de identidad y tokens de diseño',
        'Plantillas para redes y presentaciones',
      ],
      en: [
        'Visual territory and concept',
        'Logo and brand system',
        'Identity guidelines and design tokens',
        'Templates for social media and presentations',
      ],
    },
  },
  {
    slug: 'seo',
    icon: Search,
    title: { es: 'SEO y contenido', en: 'SEO and content' },
    summary: {
      es: 'Visibilidad orgánica que se sostiene en el tiempo, construida con paciencia y buenas prácticas.',
      en: 'Organic visibility that holds up over time, built with patience and good practice.',
    },
    description: {
      es: 'Investigamos qué busca tu público, ordenamos los contenidos y resolvemos lo técnico. Conviene saberlo desde el inicio: es el canal que más tarda en arrancar, y también el que mejor rinde pasado el primer año.',
      en: 'We research what your audience searches for, organise the content and fix the technical side. Worth knowing from the start: it is the slowest channel to take off, and also the one that pays off best after the first year.',
    },
    deliverables: {
      es: [
        'Keyword research e intención de búsqueda',
        'Corrección técnica y datos estructurados',
        'Producción de contenido editorial',
        'Link building y autoridad de dominio',
      ],
      en: [
        'Keyword research and search intent',
        'Technical fixes and structured data',
        'Editorial content production',
        'Link building and domain authority',
      ],
    },
  },
  {
    slug: 'ecommerce',
    icon: ShoppingBag,
    title: { es: 'E-commerce', en: 'E-commerce' },
    summary: {
      es: 'Tiendas cuidadas de principio a fin, con un checkout que acompaña en lugar de estorbar.',
      en: 'Carefully built stores end to end, with a checkout that helps rather than hinders.',
    },
    description: {
      es: 'Valoramos contigo si conviene Shopify o una solución headless con Stripe, según tu volumen y cuánta personalización necesitas. Cuidamos cada paso del embudo, porque cada clic de más en el checkout se nota en las ventas.',
      en: 'We weigh up with you whether Shopify or a headless setup with Stripe makes more sense, based on your volume and how much customisation you need. We look after every step of the funnel, because every extra click at checkout shows up in sales.',
    },
    deliverables: {
      es: [
        'Arquitectura de catálogo y búsqueda',
        'Checkout optimizado y pasarelas de pago',
        'Integración con inventario y logística',
        'Pruebas A/B sobre el embudo de compra',
      ],
      en: [
        'Catalogue architecture and search',
        'Optimised checkout and payment gateways',
        'Inventory and logistics integration',
        'A/B testing across the purchase funnel',
      ],
    },
  },
  {
    slug: 'realidad-virtual',
    icon: Boxes,
    title: { es: 'Realidad virtual (VR)', en: 'Virtual reality (VR)' },
    summary: {
      es: 'Entornos inmersivos para formar, mostrar y vender aquello que cuesta explicar con palabras.',
      en: 'Immersive environments to train, show and sell what is hard to explain in words.',
    },
    description: {
      es: 'Desarrollamos experiencias VR con Unreal Engine y Unity para Meta Quest, SteamVR y PC. Suelen tener sentido cuando hay algo difícil de enseñar en persona: una planta industrial, un protocolo de seguridad o un inmueble que aún no existe. Y si al valorarlo juntos vemos que la VR no es el mejor camino para tu caso, te lo comentamos con franqueza antes de empezar.',
      en: 'We build VR experiences with Unreal Engine and Unity for Meta Quest, SteamVR and PC. They usually make sense when something is hard to show in person: an industrial plant, a safety protocol or a building that does not exist yet. And if, once we look at it together, we see that VR is not the best route for your case, we will say so plainly before starting.',
    },
    deliverables: {
      es: [
        'Concepto, guion de interacción y prueba de concepto',
        'Desarrollo en Unreal Engine o Unity',
        'Optimización de rendimiento y confort (90 fps estables)',
        'Publicación en Meta Quest Store, SteamVR o distribución interna',
      ],
      en: [
        'Concept, interaction script and proof of concept',
        'Development in Unreal Engine or Unity',
        'Performance and comfort tuning (stable 90 fps)',
        'Release on Meta Quest Store, SteamVR or internal distribution',
      ],
    },
  },
  {
    slug: 'realidad-aumentada',
    icon: Scan,
    title: { es: 'Realidad aumentada (AR)', en: 'Augmented reality (AR)' },
    summary: {
      es: 'Capas digitales sobre el mundo real, para probar antes de comprar y entender antes de decidir.',
      en: 'Digital layers over the real world, to try before buying and understand before deciding.',
    },
    description: {
      es: 'Construimos AR para móvil y visores con Unity (AR Foundation, ARKit y ARCore) y Unreal. Funciona muy bien para probar un producto en casa antes de comprarlo, guiar un mantenimiento paso a paso o dar vida a un catálogo. Empezamos siempre con un piloto acotado para validar la idea con usuarios reales antes de invertir en el desarrollo completo.',
      en: 'We build AR for mobile and headsets with Unity (AR Foundation, ARKit and ARCore) and Unreal. It works well for trying a product at home before buying, guiding a repair step by step or bringing a catalogue to life. We always start with a small pilot to validate the idea with real users before investing in full development.',
    },
    deliverables: {
      es: [
        'Piloto funcional para validar el caso de uso',
        'Desarrollo iOS y Android con AR Foundation',
        'Modelado y optimización de activos 3D',
        'Integración con tu catálogo o sistema de inventario',
      ],
      en: [
        'Working pilot to validate the use case',
        'iOS and Android development with AR Foundation',
        '3D asset modelling and optimisation',
        'Integration with your catalogue or inventory system',
      ],
    },
  },
  {
    slug: 'chatbots-whatsapp',
    icon: MessageCircle,
    title: { es: 'Chatbots por WhatsApp', en: 'WhatsApp chatbots' },
    summary: {
      es: 'Atención automatizada en el canal donde tus clientes ya te escriben, sin perder el trato cercano.',
      en: 'Automated support on the channel where your customers already write to you, without losing the personal touch.',
    },
    description: {
      es: 'Montamos asistentes en WhatsApp que responden las preguntas de siempre, agendan citas y toman pedidos a cualquier hora. La idea no es sustituir a tu equipo, sino quitarle de encima lo repetitivo: el bot resuelve lo sencillo y pasa la conversación a una persona en cuanto hace falta. Trabajamos sobre la API oficial de WhatsApp Business, así que tu número queda verificado y las conversaciones se guardan donde puedas consultarlas.',
      en: 'We set up WhatsApp assistants that answer the usual questions, book appointments and take orders at any hour. The idea is not to replace your team but to take the repetitive work off their hands: the bot handles the simple things and hands the conversation to a person as soon as it is needed. We work on the official WhatsApp Business API, so your number is verified and conversations are stored where you can review them.',
    },
    deliverables: {
      es: [
        'Diseño de los flujos de conversación y del tono de la marca',
        'Configuración de WhatsApp Business API y número verificado',
        'Respuestas automáticas, agenda de citas y paso a agente humano',
        'Integración con tu CRM o base de datos y panel de métricas',
      ],
      en: [
        'Conversation flow design and brand tone of voice',
        'WhatsApp Business API setup and verified number',
        'Auto-replies, appointment booking and handover to a human agent',
        'Integration with your CRM or database, plus a metrics dashboard',
      ],
    },
  },
]

/* -------------------------------------------------------------- packages --- */

/*
  `price` y `time` en null no se muestran. Para publicarlos:
  price: { es: 'Desde $X MXN', en: 'From $X MXN' }, y revisa la pregunta
  frecuente sobre costos, que hoy dice que no se publican tarifas.
*/
export const PACKAGES = [
  {
    id: 'web',
    name: { es: 'Web para tu negocio', en: 'A website for your business' },
    summary: {
      es: 'Para que te encuentren y te escriban.',
      en: 'So people can find you and write to you.',
    },
    includes: {
      es: [
        'Diseño y desarrollo a la medida de tu marca',
        'Formulario de contacto y botón de WhatsApp',
        'SEO técnico y buena experiencia en el celular',
        '30 días de soporte tras el lanzamiento',
      ],
      en: [
        'Design and development tailored to your brand',
        'Contact form and WhatsApp button',
        'Technical SEO and a good experience on phones',
        '30 days of support after launch',
      ],
    },
    price: null,
    time: null,
  },
  {
    id: 'web-chatbot',
    name: { es: 'Web + chatbot de WhatsApp', en: 'Website + WhatsApp chatbot' },
    summary: {
      es: 'Para atender aunque tu equipo esté ocupado.',
      en: 'So customers are answered even when your team is busy.',
    },
    includes: {
      es: [
        'Todo lo de «Web para tu negocio»',
        'Conversaciones diseñadas con el tono de tu marca',
        'WhatsApp Business API y número verificado',
        'Respuestas automáticas, citas y paso a una persona',
      ],
      en: [
        'Everything in “A website for your business”',
        'Conversations written in your brand’s voice',
        'WhatsApp Business API and a verified number',
        'Auto-replies, bookings and handover to a person',
      ],
    },
    price: null,
    time: null,
    highlight: true,
  },
  {
    id: 'capacitacion-vr',
    name: { es: 'Capacitación en VR', en: 'VR training' },
    summary: {
      es: 'Para entrenar situaciones que en la vida real son caras o peligrosas.',
      en: 'To train for situations that are costly or dangerous in real life.',
    },
    includes: {
      es: [
        'Concepto, guion y prueba de concepto',
        'Desarrollo en Unreal Engine o Unity',
        'Ajuste de rendimiento y comodidad en el visor',
        'Publicación en tienda o distribución interna',
      ],
      en: [
        'Concept, script and proof of concept',
        'Development in Unreal Engine or Unity',
        'Performance and headset comfort tuning',
        'Store release or internal distribution',
      ],
    },
    price: null,
    time: null,
  },
]

/* -------------------------------------------------------------- projects --- */

export const PROJECTS = [
  {
    slug: 'margarita-sin-filtro',
    name: 'Margarita Sin Filtro',
    category: {
      es: 'Plataforma · Desarrollo web',
      en: 'Platform · Web development',
    },
    year: '2026',
    client: 'Margarita Sin Filtro',
    url: 'https://margaritasinfiltro.com/',
    image: '/img/projects/margarita.jpg',
    alt: {
      es: 'Portada de Margarita Sin Filtro con una ola rompiendo en la costa de Isla Margarita.',
      en: 'Margarita Sin Filtro homepage with a wave breaking on the coast of Margarita Island.',
    },
    excerpt: {
      es: 'Una plataforma que acompaña a quien quiere descubrir, invertir o mudarse a Isla Margarita.',
      en: 'A platform guiding anyone who wants to discover, invest in or move to Margarita Island.',
    },
    challenge: {
      es: 'Había mucha información suelta sobre Isla Margarita y poca en la que confiar. El reto era reunirla en un solo lugar y presentarla de forma que una persona a miles de kilómetros pudiera tomar decisiones con tranquilidad.',
      en: 'There was plenty of scattered information about Margarita Island and little of it trustworthy. The challenge was to bring it together in one place and present it so that someone thousands of kilometres away could make decisions with confidence.',
    },
    solution: {
      es: 'Construimos una plataforma con guía, acompañamiento y una sección para empresas locales, en español e inglés. El diseño apoya la confianza: fotografía real de la isla, tipografía serena y un recorrido que lleva de la curiosidad al primer contacto sin prisas.',
      en: 'We built a platform with a guide, personal support and a section for local businesses, in Spanish and English. The design supports trust: real photography of the island, calm typography and a journey that leads from curiosity to first contact without rushing.',
    },
    services: {
      es: ['Desarrollo web', 'Diseño de producto', 'Identidad de marca'],
      en: ['Web development', 'Product design', 'Brand identity'],
    },
    results: [],
    featured: true,
  },
  {
    slug: 'patty-oropeza',
    name: 'Patty Oropeza',
    category: {
      es: 'Sitio web · Wedding planner',
      en: 'Website · Wedding planner',
    },
    year: '2026',
    client: 'Patty Oropeza',
    url: 'https://pattyoropeza.com/',
    image: '/img/projects/patty.jpg',
    alt: {
      es: 'Portada del sitio de Patty Oropeza con una pareja de novios de espaldas al atardecer.',
      en: 'Patty Oropeza website homepage with a bride and groom seen from behind at sunset.',
    },
    excerpt: {
      es: 'El sitio de una wedding planner, pensado para que cada pareja sienta que la historia es suya.',
      en: 'A wedding planner’s site, designed so every couple feels the story is their own.',
    },
    challenge: {
      es: 'Patty trabaja con parejas que están tomando una decisión muy personal. El sitio tenía que transmitir cercanía y oficio a la vez, y ordenar servicios de bodas y XV años sin abrumar en la primera visita.',
      en: 'Patty works with couples making a deeply personal decision. The site had to feel both warm and expert, and organise wedding and quinceañera services without overwhelming a first-time visitor.',
    },
    solution: {
      es: 'Diseñamos un recorrido pausado: una portada con fotografía real, la forma de trabajar explicada paso a paso y una galería que deja hablar al trabajo. Se sumó un portal de acceso para dar seguimiento a cada evento.',
      en: 'We designed an unhurried journey: a homepage with real photography, the way of working explained step by step and a gallery that lets the work speak. A client portal was added to follow up on each event.',
    },
    services: {
      es: ['Desarrollo web', 'Experiencia de usuario', 'Identidad de marca'],
      en: ['Web development', 'User experience', 'Brand identity'],
    },
    results: [],
    featured: true,
  },
  {
    slug: 'magnolia-bodega-de-flores',
    name: 'Magnolia Bodega de Flores',
    category: {
      es: 'Sitio web · Diseño floral',
      en: 'Website · Floral design',
    },
    year: '2026',
    client: 'Magnolia Bodega de Flores',
    url: 'https://magnoliabf.com/',
    image: '/img/projects/magnolia.jpg',
    alt: {
      es: 'Portada de Magnolia con un montaje floral bajo un techo de telas blancas.',
      en: 'Magnolia homepage with a floral installation beneath a canopy of white fabric.',
    },
    excerpt: {
      es: 'Diseño floral de lujo en Saltillo, con una web que deja que las flores sean el centro.',
      en: 'Luxury floral design in Saltillo, with a website that lets the flowers take centre stage.',
    },
    challenge: {
      es: 'El trabajo de Magnolia es visual y se contrataba sobre todo por recomendación. Necesitaban una web que mostrara el nivel de sus montajes y facilitara la cotización sin perder el tono cuidado de la marca.',
      en: 'Magnolia’s work is visual and was mostly booked through word of mouth. They needed a site that showed the standard of their installations and made quoting easy without losing the brand’s refined tone.',
    },
    solution: {
      es: 'Una portada a pantalla completa con sus propios montajes, galería por tipo de evento y una ruta clara hacia la cotización. La paleta y la tipografía acompañan a la flor en lugar de competir con ella.',
      en: 'A full-screen homepage featuring their own installations, a gallery by event type and a clear path to requesting a quote. The palette and typography support the flowers rather than compete with them.',
    },
    services: {
      es: ['Desarrollo web', 'Diseño de producto', 'Contenido y redes'],
      en: ['Web development', 'Product design', 'Content and social'],
    },
    results: [],
    featured: true,
  },
  {
    slug: 'driver-xp',
    name: 'Driver XP',
    category: {
      es: 'Plataforma · Realidad virtual',
      en: 'Platform · Virtual reality',
    },
    year: '2026',
    client: 'Driver XP',
    url: 'https://driver-exp.com/',
    image: '/img/projects/driverxp.jpg',
    alt: {
      es: 'Portada de Driver XP con un camión de carga en carretera nocturna y el remolque dibujado como una malla digital.',
      en: 'Driver XP homepage with a freight truck on a night road, its trailer rendered as a digital wireframe.',
    },
    excerpt: {
      es: 'Entrenamiento en realidad virtual para operadores de carga, con un panel que mide el desempeño de cada flota.',
      en: 'Virtual reality training for freight drivers, with a dashboard that measures each fleet’s performance.',
    },
    challenge: {
      es: 'Entrenar a un operador de camión en situaciones críticas —clima adverso, fatiga, exceso de velocidad— significa exponer unidades, mercancía y personas. Driver XP resolvía eso con simulación, pero necesitaba un sitio que lo explicara a empresas de transporte y, además, diera a cada flota un acceso privado a sus resultados.',
      en: 'Training a truck driver for critical situations — bad weather, fatigue, speeding — means putting vehicles, cargo and people at risk. Driver XP solved that with simulation, but it needed a site that explained this to transport companies and also gave each fleet private access to its results.',
    },
    solution: {
      es: 'Construimos la web comercial y el panel en una sola pieza: la parte pública presenta el curso de seguridad vial y las dos modalidades de entrenamiento, VR y simulador de pantallas; detrás, un acceso por empresa muestra métricas, historiales y comparativas de cada operador. Los datos viven en Supabase, con un modo local de respaldo para que una demo nunca dependa de la conexión.',
      en: 'We built the marketing site and the dashboard as one piece: the public side presents the road-safety course and the two training formats, VR and screen simulator; behind it, a per-company login shows metrics, histories and comparisons for each driver. Data lives in Supabase, with a local fallback mode so a demo never depends on the connection.',
    },
    services: {
      es: ['Desarrollo web', 'Realidad virtual', 'Diseño de producto'],
      en: ['Web development', 'Virtual reality', 'Product design'],
    },
    results: [],
    featured: true,
  },
  {
    slug: 'hm-insurance-brokers',
    name: 'HM Insurance Brokers',
    category: {
      es: 'Sitio web · Seguros',
      en: 'Website · Insurance',
    },
    year: '2025',
    client: 'HM Insurance Brokers',
    url: 'https://www.hmbrokers.mx/',
    image: '/img/projects/hmbrokers.jpg',
    alt: {
      es: 'Portada del sitio de HM Insurance Brokers, correduría de seguros en Saltillo.',
      en: 'HM Insurance Brokers homepage, an insurance brokerage in Saltillo.',
    },
    excerpt: {
      es: 'El sitio de una correduría de seguros en Saltillo, con sus servicios y el contacto siempre a la mano.',
      en: 'The website of an insurance brokerage in Saltillo, with its services and contact always within reach.',
    },
    challenge: {
      es: 'Una correduría ofrece seguros muy distintos entre sí, para personas y para empresas. El sitio tenía que ordenarlos para que cada visitante encuentre el suyo y sepa cómo contratarlo.',
      en: 'A brokerage offers very different kinds of insurance, for individuals and companies. The site had to organise them so each visitor finds theirs and knows how to get it.',
    },
    solution: {
      es: 'Un recorrido claro por los servicios, las aseguradoras representadas y los pasos para contratar, con accesos directos a WhatsApp, teléfono y las dos oficinas.',
      en: 'A clear path through the services, the insurers represented and the steps to get covered, with direct access to WhatsApp, phone and both offices.',
    },
    services: {
      es: ['Desarrollo web', 'Experiencia de usuario'],
      en: ['Web development', 'User experience'],
    },
    results: [],
    featured: false,
  },
  {
    slug: 'bekker-brokers',
    name: 'Bekker Brokers',
    category: {
      es: 'Sitio web · Seguro de carga',
      en: 'Website · Cargo insurance',
    },
    year: '2025',
    client: 'Bekker Brokers',
    url: 'https://bekkerbrokers.com/',
    image: '/img/projects/bekker.jpg',
    alt: {
      es: 'Portada del sitio de Bekker Brokers, especialistas en seguro de carga transfronteriza.',
      en: 'Bekker Brokers homepage, specialists in cross-border cargo insurance.',
    },
    excerpt: {
      es: 'Seguro de carga para las rutas que cruzan México, explicado a empresas de logística de Norteamérica.',
      en: 'Cargo insurance for routes through Mexico, explained to North American logistics companies.',
    },
    challenge: {
      es: 'Las empresas de Estados Unidos, Canadá y México que mueven mercancía por rutas mexicanas necesitan entender rápido la cobertura y pedir una cotización.',
      en: 'Companies in the United States, Canada and Mexico moving goods along Mexican routes need to understand coverage quickly and request a quote.',
    },
    solution: {
      es: 'Un sitio en inglés que presenta los servicios y las preguntas frecuentes, con un formulario de cotización pensado para carga y un acceso directo a WhatsApp.',
      en: 'A site in English that presents the services and frequently asked questions, with a cargo-specific quote form and a direct WhatsApp link.',
    },
    services: {
      es: ['Desarrollo web', 'Experiencia de usuario'],
      en: ['Web development', 'User experience'],
    },
    results: [],
    featured: false,
  },
]

/* --------------------------------------------------------------- process --- */

export const PROCESS = [
  {
    step: 1,
    title: { es: 'Descubrimiento', en: 'Discovery' },
    duration: { es: '1 – 2 semanas', en: '1 – 2 weeks' },
    description: {
      es: 'Dedicamos las primeras semanas a escucharte y entender tu negocio, tus retos y a tus usuarios.',
      en: 'We spend the first weeks listening and getting to know your business, your challenges and your users.',
    },
    detail: {
      es: 'Empezamos escuchando. Entrevistamos a tu equipo, revisamos lo que ya existe y hablamos con usuarios reales siempre que es posible. De ahí sale un documento de alcance que acordamos juntos: qué entra, qué no, y cómo sabremos si funcionó.',
      en: 'We start by listening. We interview your team, review what already exists and talk to real users whenever possible. Out of that comes a scope document we agree on together: what is included, what is not, and how we will know it worked.',
    },
    outputs: {
      es: [
        'Documento de alcance y objetivos',
        'Mapa de usuarios y sus tareas',
        'Auditoría de lo existente',
      ],
      en: [
        'Scope and objectives document',
        'Map of users and their tasks',
        'Audit of what already exists',
      ],
    },
  },
  {
    step: 2,
    title: { es: 'Diseño', en: 'Design' },
    duration: { es: '2 – 4 semanas', en: '2 – 4 weeks' },
    description: {
      es: 'Damos forma a la estructura y a la dirección visual, revisándolo contigo en cada paso.',
      en: 'We shape the structure and the visual direction, reviewing it with you at every step.',
    },
    detail: {
      es: 'Primero la estructura, después la estética. Definimos jerarquías y flujos en baja fidelidad, los validamos contigo y sólo entonces subimos el nivel de acabado. Trabajamos en Figma con revisiones semanales, para que siempre sepas en qué punto estamos.',
      en: 'Structure first, aesthetics second. We define hierarchy and flows in low fidelity, validate them with you and only then raise the level of finish. We work in Figma with weekly reviews, so you always know where things stand.',
    },
    outputs: {
      es: [
        'Wireframes y arquitectura de información',
        'Diseño de alta fidelidad',
        'Sistema de componentes y tokens',
      ],
      en: [
        'Wireframes and information architecture',
        'High-fidelity design',
        'Component system and design tokens',
      ],
    },
  },
  {
    step: 3,
    title: { es: 'Desarrollo', en: 'Development' },
    duration: { es: '3 – 8 semanas', en: '3 – 8 weeks' },
    description: {
      es: 'Convertimos el diseño en código claro y escalable, con avances visibles cada dos semanas.',
      en: 'We turn the design into clear, scalable code, with visible progress every two weeks.',
    },
    detail: {
      es: 'Hacemos entregas parciales cada dos semanas en un entorno de pruebas al que tienes acceso desde el primer día, para que puedas seguir el avance y darnos tu opinión mientras aún es fácil ajustar.',
      en: 'We ship in two-week increments to a staging environment you can access from day one, so you can follow progress and give feedback while changes are still easy to make.',
    },
    outputs: {
      es: [
        'Entorno de staging permanente',
        'Código documentado en tu repositorio',
        'Pruebas automatizadas de los flujos críticos',
      ],
      en: [
        'Permanent staging environment',
        'Documented code in your own repository',
        'Automated tests for the critical flows',
      ],
    },
  },
  {
    step: 4,
    title: { es: 'Lanzamiento', en: 'Launch' },
    duration: { es: '1 semana + soporte', en: '1 week + support' },
    description: {
      es: 'Salimos a producción contigo, con seguimiento cercano durante las primeras semanas.',
      en: 'We go live with you, staying close during the first few weeks.',
    },
    detail: {
      es: 'Salimos a producción de forma gradual, acompañando el lanzamiento con monitoreo activo las primeras dos semanas. Te entregamos accesos, documentación y una sesión de traspaso con tu equipo, sin prisa y resolviendo todas las dudas.',
      en: 'We roll out to production gradually, backing the launch with active monitoring for the first two weeks. We hand over access, documentation and a handover session with your team, unhurried and answering every question.',
    },
    outputs: {
      es: [
        'Despliegue en producción',
        'Documentación y traspaso',
        '30 días de soporte incluido',
      ],
      en: [
        'Production deployment',
        'Documentation and handover',
        '30 days of support included',
      ],
    },
  },
]

/* ------------------------------------------------------------------ team --- */

/*
  El equipo prefiere no aparecer con nombre ni foto, asi que en lugar de fichas
  personales se describen las areas que cubrimos. Comunica lo mismo (quien va a
  tocar tu proyecto) sin exponer a nadie.
*/
export const TEAM = [
  {
    area: { es: 'Diseño y experiencia', en: 'Design and experience' },
    summary: {
      es: 'Damos forma a cómo se ve y cómo se usa: la estructura, la interfaz y los detalles que hacen que todo se entienda a la primera.',
      en: 'We shape how it looks and how it works: the structure, the interface and the details that make everything clear at first glance.',
    },
  },
  {
    area: { es: 'Desarrollo', en: 'Development' },
    summary: {
      es: 'Convertimos el diseño en un producto que funciona rápido, se mantiene sin dolores de cabeza y crece contigo.',
      en: 'We turn the design into a product that runs fast, is painless to maintain and grows with you.',
    },
  },
  {
    area: { es: 'Inmersivo y automatización', en: 'Immersive and automation' },
    summary: {
      es: 'Realidad virtual y aumentada con Unreal y Unity, y chatbots que atienden por WhatsApp cuando tú no puedes.',
      en: 'Virtual and augmented reality with Unreal and Unity, plus chatbots that answer on WhatsApp when you cannot.',
    },
  },
  {
    area: { es: 'Estrategia y contenido', en: 'Strategy and content' },
    summary: {
      es: 'Definimos a quién le hablas y con qué mensaje, y medimos si está funcionando para ajustar lo que haga falta.',
      en: 'We define who you are speaking to and with what message, then measure whether it is working so we can adjust what needs adjusting.',
    },
  },
]

export const VALUES = [
  {
    title: { es: 'Menos, pero mejor', en: 'Less, but better' },
    body: {
      es: 'Preferimos entregar pocas cosas bien cuidadas que muchas a medias. Te ayudamos a priorizar lo que de verdad aporta.',
      en: 'We would rather deliver a few things done well than many done halfway. We help you prioritise what genuinely adds value.',
    },
  },
  {
    title: { es: 'Sin cajas negras', en: 'No black boxes' },
    body: {
      es: 'Tienes acceso al repositorio, al entorno de pruebas y a las decisiones desde el primer día. El código es tuyo, siempre.',
      en: 'You have access to the repository, the staging environment and the decisions from day one. The code is yours, always.',
    },
  },
  {
    title: { es: 'Hablamos con datos', en: 'We speak in data' },
    body: {
      es: 'Cada proyecto arranca definiendo qué métrica queremos mover, y te contamos con honestidad cómo va evolucionando.',
      en: 'Every project starts by defining which metric we want to move, and we tell you honestly how it is progressing.',
    },
  },
  {
    title: { es: 'Pensado para durar', en: 'Built to last' },
    body: {
      es: 'Elegimos tecnología estable y bien documentada, para que tu proyecto siga siendo fácil de mantener dentro de unos años.',
      en: 'We choose stable, well-documented technology, so your project is still easy to maintain years from now.',
    },
  },
]

/*
  Lo que hacemos, no con qué lo hacemos. Un cliente no tiene por qué saber qué
  es Tailwind o ARCore; sí que reconoce "tiendas en línea" o "apps a medida".
  Las herramientas concretas viven en los `deliverables` de cada servicio.
*/
export const STACK = {
  es: [
    'Páginas web',
    'Tiendas en línea',
    'Apps a medida',
    'Realidad virtual',
    'Realidad aumentada',
    'Identidad de marca',
    'Diseño de producto',
    'Experiencia de usuario',
    'Posicionamiento en Google',
    'Chatbots por WhatsApp',
    'Campañas digitales',
    'Contenido y redes',
    'Modelado 3D',
  ],
  en: [
    'Websites',
    'Online stores',
    'Custom apps',
    'Virtual reality',
    'Augmented reality',
    'Brand identity',
    'Product design',
    'User experience',
    'Google rankings',
    'WhatsApp chatbots',
    'Digital campaigns',
    'Content and social',
    '3D modelling',
  ],
}

export const STATS = [
  {
    value: 20,
    suffix: '',
    label: { es: 'Proyectos entregados', en: 'Projects delivered' },
  },
  {
    value: 10,
    suffix: '+',
    label: {
      es: 'Años de experiencia del equipo',
      en: 'Years of team experience',
    },
  },
  {
    value: 98,
    suffix: '%',
    label: {
      es: 'Satisfacción con el producto final',
      en: 'Satisfaction with the final product',
    },
  },
  {
    value: 24,
    suffix: 'h',
    label: { es: 'Tiempo de respuesta', en: 'Response time' },
  },
]

export const FAQ = [
  {
    q: { es: '¿Cómo empezamos?', en: 'How do we get started?' },
    a: {
      es: 'Con una conversación, sin compromiso. Nos cuentas qué necesitas, resolvemos dudas y, si vemos que encajamos, preparamos una propuesta con todo por escrito: qué incluye, cómo lo haremos y en cuánto tiempo. Tú decides con calma.',
      en: 'With a conversation, no strings attached. You tell us what you need, we answer your questions and, if it feels like a good fit, we put together a proposal with everything in writing: what is included, how we will do it and how long it will take. You decide in your own time.',
    },
  },
  {
    q: { es: '¿Cuánto cuesta un proyecto?', en: 'How much does a project cost?' },
    a: {
      es: 'Depende de lo que necesites, y por eso preferimos no publicar tarifas: sería ponerle precio a algo que aún no conocemos. Después de la primera charla te pasamos una propuesta con un precio cerrado, para que no haya sorpresas por el camino.',
      en: 'It depends on what you need, which is why we prefer not to publish rates: it would mean pricing something we do not know yet. After our first conversation we send you a proposal with a fixed price, so there are no surprises along the way.',
    },
  },
  {
    q: { es: '¿Cuánto suele tardar?', en: 'How long does it usually take?' },
    a: {
      es: 'Cada proyecto lleva su ritmo. Una web suele ser cuestión de semanas y algo más complejo, como una app o una experiencia inmersiva, lleva más tiempo. En la propuesta te damos fechas concretas y las vamos revisando contigo sobre la marcha.',
      en: 'Every project has its own pace. A website is usually a matter of weeks, and something more complex, like an app or an immersive experience, takes longer. The proposal gives you specific dates, and we review them with you as we go.',
    },
  },
  {
    q: {
      es: '¿Desde dónde trabajan y a quién atienden?',
      en: 'Where do you work from and who do you work with?',
    },
    a: {
      es: 'Estamos en Saltillo, Coahuila, y acompañamos también a clientes en Venezuela, donde trabajamos de cerca con marcas de la isla de Margarita. La distancia nunca ha sido un problema: trabajamos en remoto y ajustamos las reuniones a tu horario, así que estés donde estés podemos ayudarte.',
      en: 'We are based in Saltillo, Coahuila, and we also work with clients in Venezuela, where we collaborate closely with brands on Margarita Island. Distance has never been a problem: we work remotely and fit meetings around your schedule, so wherever you are, we can help.',
    },
  },
  {
    q: {
      es: '¿Y si a mitad del proyecto quiero cambiar algo?',
      en: 'What if I want to change something mid-project?',
    },
    a: {
      es: 'Es de lo más normal, y está bien que pase. Lo vemos juntos, te decimos cómo afecta al tiempo y al presupuesto, y tú eliges si lo hacemos ahora o lo dejamos para una segunda fase. Nada se cobra sin que lo hayas aprobado antes.',
      en: 'That is completely normal, and it is fine when it happens. We look at it together, tell you how it affects the timeline and the budget, and you choose whether we do it now or leave it for a second phase. Nothing is charged without your approval first.',
    },
  },
  {
    q: {
      es: '¿El proyecto queda a mi nombre?',
      en: 'Does the project belong to me?',
    },
    a: {
      es: 'Sí, todo es tuyo. El código pasa a tu cuenta y los archivos de diseño quedan a tu nombre. No usamos licencias ni permanencias que te obliguen a seguir con nosotros.',
      en: 'Yes, all of it is yours. The code moves to your account and the design files are put in your name. We do not use licences or lock-in that force you to stay with us.',
    },
  },
  {
    q: {
      es: '¿Tengo que saber de tecnología para trabajar con ustedes?',
      en: 'Do I need to be technical to work with you?',
    },
    a: {
      es: 'Para nada. Nuestro trabajo es explicarte las cosas en un idioma que se entienda y acompañarte en las decisiones. Tú pones el conocimiento de tu negocio, que es la parte que no podemos aportar nosotros.',
      en: 'Not at all. Our job is to explain things in plain language and support you through the decisions. You bring the knowledge of your business, which is the part we cannot provide.',
    },
  },
  {
    q: { es: '¿Qué pasa después de lanzar?', en: 'What happens after launch?' },
    a: {
      es: 'No desaparecemos. Te acompañamos las primeras semanas para que todo quede rodado, y a partir de ahí puedes quedarte con un plan de mantenimiento o escribirnos cuando lo necesites. Seguimos disponibles igual.',
      en: 'We do not disappear. We stay with you for the first few weeks until everything runs smoothly, and from there you can take a maintenance plan or simply write to us whenever you need. Either way, we are still around.',
    },
  },
]
