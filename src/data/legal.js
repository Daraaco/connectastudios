import { STUDIO } from '@/data/content'

/**
 * Textos legales del sitio, en español e inglés.
 *
 * Están redactados para el estado REAL de esta web, que hoy es un sitio
 * estático sin analítica, sin publicidad y sin cookies de terceros: la única
 * información que se guarda en el navegador es la respuesta al aviso de
 * cookies. Si más adelante se añade Google Analytics, Meta Pixel o similar,
 * hay que ampliar la tabla de cookies y activar la categoría correspondiente
 * en el banner (ver src/components/layout/CookieNotice.jsx).
 *
 * Marco de referencia: la LFPDPPP mexicana (aviso de privacidad y derechos
 * ARCO) y, para visitantes desde la UE, el RGPD. La versión en inglés es una
 * traducción de cortesía; el texto en español es el que prevalece, y así se
 * indica de forma expresa en el aviso legal.
 *
 * A diferencia del resto del contenido, estas páginas se construyen con una
 * función `legalPages(lang)` en lugar de objetos `{ es, en }`: los bloques son
 * listas anidadas de párrafos y resultaba mucho más legible mantener cada
 * idioma completo por separado que intercalar traducciones campo por campo.
 */

export const LEGAL_UPDATED = {
  es: '28 de agosto de 2026',
  en: '28 August 2026',
}

/* ------------------------------------------------------------- español --- */

const PRIVACY_ES = {
  slug: 'privacidad',
  title: 'Aviso de privacidad',
  intro: `En ${STUDIO.name} tratamos tus datos personales con el mismo cuidado con el que nos gustaría que trataran los nuestros. Este aviso explica qué información recogemos, para qué la usamos y cómo puedes controlarla.`,
  blocks: [
    {
      heading: 'Quién es el responsable',
      paragraphs: [
        `${STUDIO.name}, con domicilio en ${STUDIO.city.es}, es responsable del tratamiento de los datos personales que nos facilites a través de este sitio web.`,
        `Para cualquier asunto relacionado con tus datos puedes escribirnos a ${STUDIO.email}.`,
      ],
    },
    {
      heading: 'Qué datos recogemos',
      paragraphs: [
        'Únicamente los que nos das voluntariamente a través del formulario de contacto: tu nombre, tu correo electrónico y, si decides incluirlos, el nombre de tu empresa, el servicio que te interesa, un rango de presupuesto y la descripción de tu proyecto.',
        'Si prefieres escribirnos por WhatsApp o por correo, los datos que trataremos serán los que aparezcan en esa conversación.',
        'No recogemos datos sensibles y no pedimos información bancaria a través de la web.',
      ],
    },
    {
      heading: 'Para qué los usamos',
      paragraphs: [
        'Para responder a tu consulta, preparar una propuesta si nos la pides y dar seguimiento a la conversación mientras esté abierta.',
        'No usamos tus datos para enviarte publicidad no solicitada, ni construimos perfiles comerciales con ellos.',
      ],
    },
    {
      heading: 'Con quién los compartimos',
      paragraphs: [
        'No vendemos ni cedemos tus datos a terceros.',
        'Solo los comparten con nosotros los proveedores tecnológicos que hacen funcionar el servicio, como el proveedor de alojamiento del sitio y el de correo electrónico, y siempre limitados a esa finalidad.',
      ],
    },
    {
      heading: 'Cuánto tiempo los conservamos',
      paragraphs: [
        'Conservamos la información mientras dure la conversación y, si acabamos trabajando juntos, durante la relación contractual y el tiempo que exija la normativa aplicable.',
        'Si nos pides que borremos tus datos y no hay obligación legal de conservarlos, lo hacemos.',
      ],
    },
    {
      heading: 'Tus derechos',
      paragraphs: [
        'Puedes solicitar el acceso a tus datos, su rectificación si son inexactos, su cancelación cuando ya no sean necesarios, y oponerte a determinados tratamientos. Son los llamados derechos ARCO.',
        'También puedes revocar en cualquier momento el consentimiento que nos hayas dado, sin que ello afecte a la licitud del tratamiento anterior.',
        `Para ejercerlos basta con escribirnos a ${STUDIO.email} indicando qué derecho quieres ejercer. Te responderemos en un plazo máximo de veinte días hábiles.`,
      ],
    },
    {
      heading: 'Seguridad',
      paragraphs: [
        'Aplicamos medidas técnicas y organizativas razonables para proteger la información frente a accesos no autorizados, pérdida o alteración. Ningún sistema es infalible, pero trabajamos para reducir ese riesgo al mínimo.',
      ],
    },
    {
      heading: 'Cambios en este aviso',
      paragraphs: [
        'Si cambiamos la forma en que tratamos los datos, actualizaremos este aviso y la fecha que aparece al inicio. Te recomendamos revisarlo de vez en cuando.',
      ],
    },
  ],
}

const COOKIES_ES = {
  slug: 'cookies',
  title: 'Política de cookies',
  intro:
    'Esta web usa muy pocas cookies, y ninguna de publicidad. Aquí te contamos exactamente cuáles son y para qué sirven.',
  blocks: [
    {
      heading: 'Qué es una cookie',
      paragraphs: [
        'Una cookie es un archivo pequeño que un sitio guarda en tu navegador para recordar algo entre visitas: por ejemplo, que ya cerraste un aviso.',
        'Junto a las cookies existen otras tecnologías parecidas, como el almacenamiento local del navegador, que cumplen la misma función y que aquí tratamos igual.',
      ],
    },
    {
      heading: 'Qué usamos en este sitio',
      paragraphs: [
        'Hoy este sitio es una web estática: no lleva Google Analytics, ni píxeles de redes sociales, ni cookies de publicidad o de seguimiento entre sitios.',
        'La única información que guardamos en tu navegador es tu respuesta al aviso de cookies, para no volver a mostrártelo en cada visita. Se guarda en el almacenamiento local de tu propio navegador, no se envía a ningún servidor y nadie más puede leerla.',
        'El idioma que elijas con el botón ES / EN también se recuerda en tu navegador mientras dure la visita, con el mismo criterio: no sale de tu equipo.',
      ],
    },
    {
      heading: 'Detalle',
      table: {
        head: ['Nombre', 'Tipo', 'Para qué sirve', 'Duración'],
        rows: [
          [
            'cs_cookie_consent',
            'Técnica (necesaria)',
            'Recuerda si aceptaste o rechazaste el aviso de cookies para no repetirlo.',
            'Hasta que borres los datos del navegador',
          ],
          [
            'connectastudio:lang',
            'Técnica (necesaria)',
            'Recuerda si estás viendo el sitio en español o en inglés.',
            'Hasta que cierres la pestaña',
          ],
        ],
      },
      paragraphs: [
        'Las cookies técnicas como estas no requieren consentimiento previo, porque sin ellas el aviso reaparecería en cada página y el idioma se reiniciaría al navegar.',
      ],
    },
    {
      heading: 'Servicios externos',
      paragraphs: [
        'Algunos enlaces te llevan a plataformas de terceros, como WhatsApp, Instagram, LinkedIn, GitHub o Facebook. Esos sitios tienen sus propias políticas de cookies, que se aplican en cuanto sales de aquí.',
        'Las tipografías del sitio se sirven desde Google Fonts. Si tu navegador las descarga, Google puede registrar esa petición conforme a su propia política de privacidad.',
      ],
    },
    {
      heading: 'Cómo cambiar tu decisión',
      paragraphs: [
        'Puedes cambiar tu elección en cualquier momento desde el enlace «Configurar cookies» del pie de página.',
        'También puedes borrar o bloquear cookies desde la configuración de tu navegador. Al hacerlo, el aviso volverá a mostrarse en tu próxima visita.',
      ],
    },
  ],
}

const TERMS_ES = {
  slug: 'aviso-legal',
  title: 'Aviso legal',
  intro:
    'Condiciones de uso de este sitio web y datos identificativos de quien lo opera.',
  blocks: [
    {
      heading: 'Titular del sitio',
      paragraphs: [
        `Este sitio web es operado por ${STUDIO.name}, estudio de diseño, desarrollo y marketing digital con base en ${STUDIO.city.es}.`,
        `Correo de contacto: ${STUDIO.email}. Teléfono: ${STUDIO.phone}.`,
      ],
    },
    {
      heading: 'Uso del sitio',
      paragraphs: [
        'El contenido de esta web es informativo. Al navegar por ella te comprometes a hacer un uso lícito y a no realizar acciones que puedan dañar su funcionamiento o impedir el acceso a otras personas.',
        'Los precios que aparecen en la sección de servicios son precios de arranque orientativos: sirven para que te hagas una idea, no constituyen una oferta cerrada. El precio final de cada proyecto se fija por escrito en la propuesta correspondiente.',
      ],
    },
    {
      heading: 'Propiedad intelectual',
      paragraphs: [
        `Los textos, el diseño, el código y los elementos gráficos de este sitio pertenecen a ${STUDIO.name}, salvo que se indique lo contrario.`,
        'Los trabajos que se muestran en el portafolio se publican con fines de muestra. Las marcas, logotipos e imágenes de cada proyecto pertenecen a sus respectivos titulares y aparecen aquí únicamente para identificar el trabajo realizado.',
      ],
    },
    {
      heading: 'Enlaces a otros sitios',
      paragraphs: [
        'Esta web enlaza a sitios de terceros, incluidos los proyectos del portafolio y nuestras redes sociales. No somos responsables del contenido ni de las prácticas de privacidad de esos sitios.',
      ],
    },
    {
      heading: 'Responsabilidad',
      paragraphs: [
        'Procuramos que la información publicada esté actualizada y sea correcta, pero puede contener errores o quedar desfasada. No asumimos responsabilidad por las decisiones que se tomen basándose únicamente en el contenido de esta web.',
        'Tampoco garantizamos que el sitio esté disponible de forma ininterrumpida, aunque hacemos lo posible por que así sea.',
      ],
    },
    {
      heading: 'Idioma',
      paragraphs: [
        'Este sitio se ofrece en español y en inglés. La versión en inglés es una traducción de cortesía; en caso de discrepancia entre ambas, prevalece el texto en español.',
      ],
    },
    {
      heading: 'Legislación aplicable',
      paragraphs: [
        'Estas condiciones se rigen por la legislación mexicana. Para cualquier controversia, las partes se someten a los tribunales competentes de Saltillo, Coahuila, salvo que la normativa aplicable disponga otro fuero.',
      ],
    },
  ],
}

/* ------------------------------------------------------------- english --- */

const PRIVACY_EN = {
  slug: 'privacidad',
  title: 'Privacy notice',
  intro: `At ${STUDIO.name} we handle your personal data with the same care we would want for our own. This notice explains what information we collect, what we use it for and how you can control it.`,
  blocks: [
    {
      heading: 'Who is responsible',
      paragraphs: [
        `${STUDIO.name}, based in ${STUDIO.city.en}, is responsible for processing the personal data you provide through this website.`,
        `For anything related to your data you can write to us at ${STUDIO.email}.`,
      ],
    },
    {
      heading: 'What data we collect',
      paragraphs: [
        'Only what you give us voluntarily through the contact form: your name, your email address and, if you choose to include them, your company name, the service you are interested in, a budget range and a description of your project.',
        'If you prefer to write to us on WhatsApp or by email, the data we process will be whatever appears in that conversation.',
        'We do not collect sensitive data and we never ask for banking information through the website.',
      ],
    },
    {
      heading: 'What we use it for',
      paragraphs: [
        'To answer your enquiry, prepare a proposal if you ask for one and follow up on the conversation while it is open.',
        'We do not use your data to send you unsolicited advertising, nor do we build commercial profiles with it.',
      ],
    },
    {
      heading: 'Who we share it with',
      paragraphs: [
        'We do not sell or transfer your data to third parties.',
        'It is only shared with the technology providers that keep the service running, such as our website hosting and email providers, and always limited to that purpose.',
      ],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        'We keep the information for as long as the conversation lasts and, if we end up working together, for the duration of the contractual relationship and for as long as applicable law requires.',
        'If you ask us to delete your data and there is no legal obligation to keep it, we delete it.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'You may request access to your data, its correction if inaccurate, its deletion when no longer necessary, and object to certain processing. These are known as ARCO rights under Mexican law.',
        'You may also withdraw your consent at any time, without affecting the lawfulness of processing carried out beforehand.',
        `To exercise them, simply write to us at ${STUDIO.email} stating which right you wish to exercise. We will reply within a maximum of twenty working days.`,
      ],
    },
    {
      heading: 'Security',
      paragraphs: [
        'We apply reasonable technical and organisational measures to protect the information against unauthorised access, loss or alteration. No system is infallible, but we work to keep that risk to a minimum.',
      ],
    },
    {
      heading: 'Changes to this notice',
      paragraphs: [
        'If we change the way we handle data, we will update this notice and the date shown at the top. We recommend reviewing it from time to time.',
      ],
    },
  ],
}

const COOKIES_EN = {
  slug: 'cookies',
  title: 'Cookie policy',
  intro:
    'This website uses very few cookies, and none for advertising. Here we explain exactly which ones they are and what they do.',
  blocks: [
    {
      heading: 'What a cookie is',
      paragraphs: [
        'A cookie is a small file a website stores in your browser to remember something between visits: for example, that you already dismissed a notice.',
        'Alongside cookies there are similar technologies, such as browser local storage, which serve the same purpose and which we treat the same way here.',
      ],
    },
    {
      heading: 'What we use on this site',
      paragraphs: [
        'Today this site is a static website: it carries no Google Analytics, no social media pixels and no advertising or cross-site tracking cookies.',
        'The only information we store in your browser is your response to the cookie notice, so we do not show it again on every visit. It is kept in your own browser’s local storage, it is never sent to any server and nobody else can read it.',
        'The language you choose with the ES / EN button is also remembered in your browser for the duration of your visit, on the same basis: it never leaves your device.',
      ],
    },
    {
      heading: 'Details',
      table: {
        head: ['Name', 'Type', 'Purpose', 'Duration'],
        rows: [
          [
            'cs_cookie_consent',
            'Technical (necessary)',
            'Remembers whether you accepted or declined the cookie notice, so it is not repeated.',
            'Until you clear your browser data',
          ],
          [
            'connectastudio:lang',
            'Technical (necessary)',
            'Remembers whether you are viewing the site in Spanish or English.',
            'Until you close the tab',
          ],
        ],
      },
      paragraphs: [
        'Technical cookies like these do not require prior consent, because without them the notice would reappear on every page and the language would reset as you navigate.',
      ],
    },
    {
      heading: 'External services',
      paragraphs: [
        'Some links take you to third-party platforms such as WhatsApp, Instagram, LinkedIn, GitHub or Facebook. Those sites have their own cookie policies, which apply as soon as you leave here.',
        'The site’s fonts are served from Google Fonts. If your browser downloads them, Google may log that request under its own privacy policy.',
      ],
    },
    {
      heading: 'How to change your decision',
      paragraphs: [
        'You can change your choice at any time from the “Cookie settings” link in the footer.',
        'You can also delete or block cookies from your browser settings. If you do, the notice will appear again on your next visit.',
      ],
    },
  ],
}

const TERMS_EN = {
  slug: 'aviso-legal',
  title: 'Legal notice',
  intro:
    'Terms of use for this website and identifying details of the company that operates it.',
  blocks: [
    {
      heading: 'Site owner',
      paragraphs: [
        `This website is operated by ${STUDIO.name}, a design, development and digital marketing studio based in ${STUDIO.city.en}.`,
        `Contact email: ${STUDIO.email}. Phone: ${STUDIO.phone}.`,
      ],
    },
    {
      heading: 'Use of the site',
      paragraphs: [
        'The content of this website is informational. By browsing it you agree to make lawful use of it and not to take actions that could damage its operation or prevent others from accessing it.',
        'The prices shown in the services section are indicative starting prices: they are there to give you an idea and do not constitute a binding offer. The final price of each project is set in writing in the corresponding proposal.',
      ],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        `The text, design, code and graphic elements of this site belong to ${STUDIO.name}, unless stated otherwise.`,
        'The work shown in the portfolio is published for illustrative purposes. The trademarks, logos and images of each project belong to their respective owners and appear here solely to identify the work carried out.',
      ],
    },
    {
      heading: 'Links to other sites',
      paragraphs: [
        'This website links to third-party sites, including portfolio projects and our social media profiles. We are not responsible for the content or the privacy practices of those sites.',
      ],
    },
    {
      heading: 'Liability',
      paragraphs: [
        'We aim to keep the published information current and accurate, but it may contain errors or become outdated. We accept no liability for decisions taken solely on the basis of the content of this website.',
        'Nor do we guarantee that the site will be available without interruption, although we do our best to ensure it is.',
      ],
    },
    {
      heading: 'Language',
      paragraphs: [
        'This site is offered in Spanish and English. The English version is a courtesy translation; in the event of any discrepancy between the two, the Spanish text prevails.',
      ],
    },
    {
      heading: 'Governing law',
      paragraphs: [
        'These terms are governed by Mexican law. For any dispute, the parties submit to the competent courts of Saltillo, Coahuila, unless applicable law provides for a different jurisdiction.',
      ],
    },
  ],
}

/* ----------------------------------------------------------------- api --- */

const PAGES = {
  es: { privacy: PRIVACY_ES, cookies: COOKIES_ES, terms: TERMS_ES },
  en: { privacy: PRIVACY_EN, cookies: COOKIES_EN, terms: TERMS_EN },
}

/** Devuelve las tres páginas legales en el idioma pedido. */
export function legalPages(lang = 'es') {
  const set = PAGES[lang] ?? PAGES.es
  return [set.privacy, set.cookies, set.terms]
}

/** Una página legal concreta, por su slug (el slug no cambia entre idiomas). */
export function legalPage(slug, lang = 'es') {
  return legalPages(lang).find((page) => page.slug === slug)
}
