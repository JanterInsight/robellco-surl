/* ==========================================================================
   main.js — orquestación de los componentes de la landing
   Cada componente se inicializa de forma independiente: si uno falla o su
   marcado aún no existe, los demás siguen funcionando.
   ========================================================================== */

import { initMenu } from "./components/menu.js";
import { initGallery } from "./components/gallery.js";
import { initForm } from "./components/form.js";
import { initWhatsApp } from "./components/whatsapp.js";

/** Punto único de arranque. */
function init() {
  // Envolvemos cada uno en try/catch para que un fallo en una sección
  // (p. ej. aún sin marcado) no tumbe el resto de la página.
  initMenu(document);

  // Galería: sólo si existe la retícula en el documento.
  if (document.querySelector(".gallery__grid")) {
    initGallery(document);
  }

  // Formulario: sólo si existe el formulario en el documento.
  if (document.querySelector("form[data-contact-form]")) {
    initForm(document);
  }

  // Enlaces WhatsApp: sólo si existen enlaces wa.me.
  if (document.querySelector("[data-whatsapp]")) {
    initWhatsApp(document);
  }

  // Marca que los componentes están listos (útil para pruebas y depuración).
  document.documentElement.dataset.appReady = "true";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}