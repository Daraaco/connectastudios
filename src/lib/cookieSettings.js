/**
 * Puente entre el enlace «Configurar cookies» del pie y el aviso de cookies,
 * que viven en ramas distintas del árbol.
 *
 * Va en su propio módulo (y no dentro de CookieNotice.jsx) para que ese archivo
 * exporte sólo componentes y el fast refresh de React siga funcionando.
 */
export const COOKIE_SETTINGS_EVENT = 'cs:open-cookie-settings'

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(COOKIE_SETTINGS_EVENT))
}
