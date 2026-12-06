/**
 * Logotipos de marca en SVG.
 *
 * lucide-react dejó de incluir logos de terceros (Instagram, GitHub, LinkedIn…)
 * por motivos de licencia, así que se dibujan aquí en lugar de añadir otra
 * dependencia sólo para cuatro iconos.
 *
 * Todos comparten el mismo contrato que los iconos de lucide para que se puedan
 * intercambiar sin tocar quien los usa:
 *   - `size` controla ancho y alto.
 *   - El trazo/relleno hereda `currentColor`.
 *   - Son decorativos: el texto accesible lo pone quien los renderiza.
 */

const base = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': 'true',
  focusable: 'false',
})

export function InstagramIcon({ size = 18, className }) {
  return (
    <svg {...base(size)} className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function WhatsappIcon({ size = 18, className }) {
  // Glifo sólido: el contorno fino del teléfono se pierde por debajo de 20px.
  return (
    <svg {...base(size)} className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-2.6 4.3c-.15 0-.4.06-.61.28-.21.22-.8.79-.8 1.92 0 1.13.82 2.22.94 2.37.11.15 1.6 2.45 3.89 3.43.54.24.97.38 1.3.48.55.17 1.05.15 1.44.09.44-.07 1.35-.55 1.55-1.09.19-.54.19-1 .13-1.09-.05-.1-.2-.15-.42-.26-.22-.11-1.34-.66-1.55-.73-.2-.08-.35-.11-.5.1-.15.22-.57.73-.7.88-.13.15-.26.17-.48.06-.22-.11-.94-.35-1.79-1.11-.66-.59-1.11-1.32-1.24-1.54-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.14-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.21-.68-1.66-.18-.43-.37-.37-.5-.38-.13 0-.28-.01-.43-.01Z" />
    </svg>
  )
}

export function LinkedinIcon({ size = 18, className }) {
  return (
    <svg {...base(size)} className={className} fill="currentColor">
      <path d="M4.98 3.5A2.49 2.49 0 0 0 2.5 6a2.49 2.49 0 0 0 2.48 2.5h.03A2.49 2.49 0 0 0 7.5 6a2.49 2.49 0 0 0-2.49-2.5ZM3 9.75h4v10.75H3V9.75Zm6.5 0h3.83v1.47h.06c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.5 4.8 5.76v5.47h-4v-4.85c0-1.16-.02-2.65-1.68-2.65-1.68 0-1.94 1.26-1.94 2.56v4.94h-4V9.75Z" />
    </svg>
  )
}

export function GithubIcon({ size = 18, className }) {
  return (
    <svg {...base(size)} className={className} fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
    </svg>
  )
}

export function FacebookIcon({ size = 18, className }) {
  return (
    <svg {...base(size)} className={className} fill="currentColor">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33v7.03C18.34 21.24 22 17.08 22 12.06Z" />
    </svg>
  )
}
