/* ==========================================================================
   whatsapp.js — construcción de enlaces wa.me con mensaje prellenado
   Número confirmado del negocio: +53 5 4800850 -> wa.me/5354800850
   Fase 3: implementación completa (mensaje contextual por origen del enlace).
   ========================================================================== */

/** Número de WhatsApp del negocio en formato internacional sin "+". */
export const WHATSAPP_NUMBER = "5354800850";

/**
 * @param {ParentNode} root
 * @returns {void}
 */
export function initWhatsApp(root = document) {
  const links = root.querySelectorAll("[data-whatsapp]");
  links.forEach((link) => {
    if (!(link instanceof HTMLAnchorElement)) return;
    // El href base ya está en el marcado; aquí sólo se enriquece en Fase 3.
    link.dataset.whatsappReady = "true";
  });
}