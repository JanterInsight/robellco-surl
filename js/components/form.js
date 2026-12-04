/* ==========================================================================
   form.js — validación y envío del formulario de contacto
   Requisitos (SPEC): validación en cliente con JS nativo
   (checkValidity() o regex), mensaje de éxito/error amigable, NUNCA alert().
   Envío por mailto: o Formspree/Formsubmit.
   Fase 3: implementación completa.
   ========================================================================== */

/**
 * @param {ParentNode} root
 * @returns {void}
 */
export function initForm(root = document) {
  const form = root.querySelector("form[data-contact-form]");
  if (!form) return;
  // Fase 3
}