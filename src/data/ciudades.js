/*
  PÁGINAS LOCALES POR CIUDAD
  --------------------------
  Contenido de /agencia-diseno-web-saltillo y /agencia-diseno-web-monterrey.

  Por qué existe este archivo y no una plantilla con la ciudad sustituida:
  dos páginas idénticas salvo el topónimo son contenido duplicado, y Google
  indexa una y descarta la otra (o las dos). Cada ciudad tiene aquí su propio
  texto —su industria, sus zonas, sus preguntas— escrito de cero. Si algún día
  se añade una tercera ciudad, la regla es la misma: se escribe, no se clona.

  IMPORTANTE sobre la dirección física: el estudio SOLO tiene sede en Saltillo.
  Monterrey se declara como zona de servicio (`areaServed`), nunca como
  dirección. Inventar una sede es exactamente lo que Google penaliza en local,
  y además sería falso. Por eso `hasAddress` distingue una ciudad de la otra.

  Los campos de texto son `{ es, en }` y se leen con `pick()`, igual que
  content.js.
*/

export const CITIES = [
  {
    slug: 'agencia-diseno-web-saltillo',
    city: 'Saltillo',
    region: 'Coahuila',
    regionCode: 'MX-COA',
    // Hay sede real: la página puede declarar dirección y coordenadas.
    hasAddress: true,
    geo: { lat: 25.4232, lng: -101.0053 },

    eyebrow: { es: 'Saltillo, Coahuila', en: 'Saltillo, Coahuila' },
    title: {
      es: 'Agencia de diseño y desarrollo web en Saltillo.',
      en: 'Web design and development agency in Saltillo.',
    },
    accentWords: { es: ['Saltillo.'], en: ['Saltillo.'] },
    intro: {
      es: 'Estamos en Saltillo y aquí es donde trabajamos todos los días. Diseñamos y programamos sitios web, tiendas en línea, aplicaciones y chatbots por WhatsApp para negocios de la ciudad y de toda la región sureste de Coahuila. Si prefieres vernos en persona antes de decidir, se puede: es una de las ventajas de contratar cerca.',
      en: 'We are based in Saltillo and this is where we work every day. We design and build websites, online stores, apps and WhatsApp chatbots for businesses in the city and across south-eastern Coahuila. If you would rather meet in person before deciding, that works: it is one of the advantages of hiring locally.',
    },

    /*
      El bloque que de verdad diferencia la página: por qué este mercado en
      concreto, con detalle que no se podría copiar y pegar a otra ciudad.
    */
    marketTitle: {
      es: 'Cómo trabajamos con negocios de Saltillo',
      en: 'How we work with Saltillo businesses',
    },
    market: {
      es: [
        'Saltillo es una ciudad industrial con mucha empresa mediana —proveeduría automotriz, manufactura, despachos profesionales— que suele llegar con el mismo punto de partida: una página vieja que nadie puede actualizar, o ninguna. Ahí lo primero no es rediseñar, es recuperar el control del sitio y dejarlo en un sistema que tu equipo pueda editar sin llamarnos.',
        'Con comercio local y servicios —clínicas, restaurantes, salones, despachos— el objetivo suele ser otro: aparecer en Google Maps cuando alguien busca desde el celular a diez cuadras de distancia. Eso se trabaja con ficha de Google Business Profile, reseñas y un sitio que cargue rápido en datos móviles, no con más publicidad pagada.',
        'Al ser locales podemos hacer sesiones presenciales en la fase de descubrimiento, que es cuando más se gana estando en la misma sala. El resto del proyecto avanza en remoto con entregas cada dos semanas.',
      ],
      en: [
        'Saltillo is an industrial city with many mid-sized companies — automotive suppliers, manufacturing, professional firms — and they usually arrive with the same starting point: an old site nobody can update, or no site at all. There the first step is not a redesign, it is regaining control of the site and moving it to a system your team can edit without calling us.',
        'With local retail and services — clinics, restaurants, salons, firms — the goal is usually different: showing up on Google Maps when someone searches from their phone ten blocks away. That is built with a Google Business Profile, reviews and a site that loads fast on mobile data, not with more paid advertising.',
        'Being local, we can run the discovery sessions in person, which is when being in the same room pays off most. The rest of the project runs remotely with deliveries every two weeks.',
      ],
    },

    areasTitle: { es: 'Zonas y alrededores', en: 'Areas we cover' },
    areas: [
      'Saltillo centro',
      'Ramos Arizpe',
      'Arteaga',
      'Derramadero',
      'Parras de la Fuente',
      'Monclova',
      'Torreón',
    ],

    faq: [
      {
        q: {
          es: '¿Tienen oficina en Saltillo?',
          en: 'Do you have an office in Saltillo?',
        },
        a: {
          es: 'Sí, el estudio tiene su base en Saltillo, Coahuila. Trabajamos con cita previa, así que escríbenos antes y coordinamos día y hora para vernos con calma.',
          en: 'Yes, the studio is based in Saltillo, Coahuila. We work by appointment, so write to us first and we will arrange a day and time to meet properly.',
        },
      },
      {
        q: {
          es: '¿Atienden a empresas de Ramos Arizpe y Arteaga?',
          en: 'Do you work with companies in Ramos Arizpe and Arteaga?',
        },
        a: {
          es: 'Sí. Están a minutos de Saltillo y trabajamos con negocios de ambos municipios con normalidad, igual que en Derramadero y el resto de la zona industrial.',
          en: 'Yes. They are minutes from Saltillo and we work with businesses in both municipalities as a matter of course, as well as in Derramadero and the rest of the industrial area.',
        },
      },
      {
        q: {
          es: '¿Pueden ayudarme a aparecer en Google Maps en Saltillo?',
          en: 'Can you help me appear on Google Maps in Saltillo?',
        },
        a: {
          es: 'Sí. Configuramos y optimizamos tu ficha de Google Business Profile, ordenamos categorías y fotos, y conectamos el sitio con datos estructurados de negocio local. Es lo que más rápido mueve la aguja cuando tus clientes te buscan desde el celular.',
          en: 'Yes. We set up and optimise your Google Business Profile, sort out categories and photos, and connect the site with local business structured data. It is what moves the needle fastest when your customers search for you from their phone.',
        },
      },
    ],
  },

  {
    slug: 'agencia-diseno-web-monterrey',
    city: 'Monterrey',
    region: 'Nuevo León',
    regionCode: 'MX-NLE',
    /*
      NO hay sede en Monterrey. La página se posiciona como estudio que atiende
      la ciudad, y lo dice abiertamente en el texto. Sin dirección, sin geo y
      sin LocalBusiness con domicilio: el JSON-LD de esta página usa
      `areaServed` y apunta al negocio real de Saltillo.
    */
    hasAddress: false,
    geo: null,

    eyebrow: { es: 'Monterrey y área metropolitana', en: 'Monterrey metro area' },
    title: {
      es: 'Agencia de diseño y desarrollo web para Monterrey.',
      en: 'Web design and development agency for Monterrey.',
    },
    accentWords: { es: ['Monterrey.'], en: ['Monterrey.'] },
    intro: {
      es: 'Trabajamos con empresas de Monterrey y su área metropolitana desde Saltillo, a hora y media por carretera. Hacemos sitios web, plataformas a medida, aplicaciones, experiencias de realidad virtual y chatbots por WhatsApp. Las reuniones son por videollamada y, cuando un proyecto lo pide, vamos a San Pedro o al centro sin problema.',
      en: 'We work with companies in Monterrey and its metro area from Saltillo, ninety minutes away by road. We build websites, custom platforms, apps, virtual reality experiences and WhatsApp chatbots. Meetings happen over video call and, when a project calls for it, we drive to San Pedro or downtown without any fuss.',
    },

    marketTitle: {
      es: 'Qué nos suelen pedir en Monterrey',
      en: 'What Monterrey clients usually ask for',
    },
    market: {
      es: [
        'Monterrey es el mercado más competido del norte y eso cambia el encargo. Aquí rara vez basta con "una página bonita": el sitio compite con agencias grandes y con presupuestos de medios altos, así que el trabajo está en diferenciar la propuesta y en que cada visita cueste menos de lo que deja.',
        'Buena parte de lo que nos llega desde Nuevo León es industrial y B2B: fabricantes, logística, empresas de transporte y despachos que necesitan explicar algo técnico a un comité de compra. Ahí funcionan bien las piezas que enseñan en vez de describir —un configurador, una demo en 3D, una experiencia de realidad virtual— y es justo lo que hicimos con Driver XP para capacitación de operadores de carga.',
        'Y una cosa que decimos de frente: si lo que necesitas es presencia física constante en la ciudad y reuniones semanales en tus oficinas, hay agencias regias que te van a servir mejor. Nosotros encajamos cuando lo que pesa es el producto digital y el equipo que lo construye.',
      ],
      en: [
        'Monterrey is the most competitive market in northern Mexico and that changes the brief. A nice-looking page is rarely enough here: the site competes with large agencies and serious media budgets, so the work lies in sharpening the proposition and making each visit cost less than it returns.',
        'Much of what reaches us from Nuevo León is industrial and B2B: manufacturers, logistics, transport companies and firms that need to explain something technical to a buying committee. Pieces that show rather than describe work well there — a configurator, a 3D demo, a virtual reality experience — which is exactly what we built with Driver XP for freight driver training.',
        'And one thing we say plainly: if what you need is a constant physical presence in the city and weekly meetings at your offices, a Monterrey-based agency will serve you better. We fit when the weight is on the digital product and the team building it.',
      ],
    },

    areasTitle: {
      es: 'Área metropolitana que atendemos',
      en: 'Metro area we serve',
    },
    areas: [
      'Monterrey',
      'San Pedro Garza García',
      'San Nicolás de los Garza',
      'Guadalupe',
      'Apodaca',
      'Santa Catarina',
      'Escobedo',
      'Cadereyta',
    ],

    faq: [
      {
        q: {
          es: '¿Tienen oficina en Monterrey?',
          en: 'Do you have an office in Monterrey?',
        },
        a: {
          es: 'No. El estudio está en Saltillo y atendemos Monterrey desde ahí, a hora y media de camino. Preferimos decirlo claro antes que anunciar una dirección que no existe. Las reuniones son por videollamada y viajamos a la ciudad cuando el proyecto lo justifica.',
          en: 'No. The studio is in Saltillo and we serve Monterrey from there, ninety minutes away. We would rather say so plainly than advertise an address that does not exist. Meetings are over video call and we travel to the city when the project justifies it.',
        },
      },
      {
        q: {
          es: '¿Trabajar con un estudio de fuera complica el proyecto?',
          en: 'Does working with a studio from out of town complicate things?',
        },
        a: {
          es: 'En la práctica no. Tienes acceso al entorno de pruebas y al repositorio desde el primer día, hacemos entregas cada dos semanas y las reuniones se ajustan a tu horario. La mayoría de nuestros clientes están fuera de Saltillo, incluidos algunos en Venezuela.',
          en: 'In practice, no. You have access to the staging environment and the repository from day one, we deliver every two weeks and meetings fit your schedule. Most of our clients are outside Saltillo, including several in Venezuela.',
        },
      },
      {
        q: {
          es: '¿Hacen realidad virtual para capacitación industrial?',
          en: 'Do you build virtual reality for industrial training?',
        },
        a: {
          es: 'Sí, es una de las cosas que más nos piden desde Nuevo León. Desarrollamos en Unreal Engine y Unity para Meta Quest y PC, con casos como entrenar maniobras de riesgo sin exponer equipo ni personal. Empezamos siempre con una prueba de concepto acotada.',
          en: 'Yes, it is one of the things we are asked for most from Nuevo León. We develop in Unreal Engine and Unity for Meta Quest and PC, for cases such as training risky manoeuvres without putting equipment or people at risk. We always start with a contained proof of concept.',
        },
      },
    ],
  },
]

/** Devuelve la ficha de una ciudad por su slug, o `undefined` si no existe. */
export function city(slug) {
  return CITIES.find((entry) => entry.slug === slug)
}
