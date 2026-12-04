/* ==========================================================================
   whatsapp.js — mensaje contextual por origen del enlace wa.me
   Número confirmado del negocio: +53 5 4800850 -> wa.me/5354800850
   ========================================================================== */

/** Número de WhatsApp del negocio en formato internacional sin "+". */
export const WHATSAPP_NUMBER = "5354800850";

/**
 * Documento dueño de `root`. Acepta un Document o un elemento.
 *
 * @param {ParentNode} root
 * @returns {Document | null}
 */
function documentOf(root) {
  if (!root) return null;
  if (root.nodeType === 9) return root;
  if (root.ownerDocument) return root.ownerDocument;
  return null;
}

/**
 * @param {string} origen
 * @returns {string}
 */
function mensajePara(origen) {
  if (origen === "hero") {
    return "Hola, vi su página y quiero pedir productos de cuidado capilar.";
  }
  if (origen === "menu-movil") {
    return "Hola, los contacté desde el menú de su página web.";
  }
  if (origen === "contacto") {
    return "Hola, quiero coordinar un pedido y la entrega a domicilio.";
  }
  if (origen === "footer") {
    return "Hola, los contacté desde el pie de su página web.";
  }
  return "Hola, los contacté desde su página web.";
}

/**
 * Enriquece los enlaces [data-whatsapp] con mensaje prellenado.
 * El href base (wa.me/5354800850) ya está en el marcado, así que sin JS
 * el enlace sigue funcionando: sólo se le agrega el texto.
 *
 * @param {ParentNode} root
 * @returns {{ numero: string }}
 */
export function initWhatsApp(root = document) {
  const links = Array.from(root.querySelectorAll("[data-whatsapp]"));

  const doc = documentOf(root);
  if (doc && doc.documentElement) {
    doc.documentElement.dataset.whatsappReady = "true";
  }

  links.forEach((link) => {
    if (!link || link.tagName !== "A") return;

    const mensaje = mensajePara(link.dataset.whatsapp || "");

    let href = link.getAttribute("href") || "";
    if (!href) {
      href = "https://wa.me/" + WHATSAPP_NUMBER;
    }

    const base = href.split("?")[0];
    link.href = base + "?text=" + encodeURIComponent(mensaje);
    link.target = "_blank";
    link.rel = "noopener";
  });

  return { numero: WHATSAPP_NUMBER };
}