/* ==========================================================================
   menu.js — menú hamburguesa para móvil (< 640px)
   Requisitos (SPEC): funcional en <640px, cerrar al click en enlace o fuera
   del menú. Accesibilidad: aria-expanded, foco atrapado, cierre con Esc.
   ========================================================================== */

/** Selector del botón hamburguesa. */
const TOGGLE_SELECTOR = ".menu-toggle";
/** Selector del panel que se abre/cierra. */
const PANEL_SELECTOR = ".menu-panel";

/**
 * Inicializa el menú móvil sobre `root` (normalmente `document`).
 * Devuelve una función para cerrar el panel (útil para tests o reinicios).
 *
 * @param {ParentNode} root
 * @returns {() => void} close
 */
export function initMenu(root = document) {
  const toggle = root.querySelector(TOGGLE_SELECTOR);
  const panel = root.querySelector(PANEL_SELECTOR);

  if (!toggle || !panel) {
    return () => {};
  }

  const panelId = panel.getAttribute("id") || "";
  const links = panel.querySelectorAll("a[href]");

  let isOpen = false;

  /** Elementos enfocables dentro del panel (para focus trap). */
  const focusable = () =>
    Array.from(panel.querySelectorAll("a[href], button:not([disabled])")).filter(
      (el) => el.offsetParent !== null,
    );

  function setOpen(next) {
    isOpen = next;
    toggle.setAttribute("aria-expanded", String(next));
    toggle.setAttribute(
      "aria-label",
      next ? "Cerrar menú de navegación" : "Abrir menú de navegación",
    );
    // Mecanismo único de ocultación: atributo [hidden], igual que el
    // lightbox (consistencia; el panel permanece fuera del árbol de
    // accesibilidad y del orden de tabulación mientras está cerrado).
    panel.hidden = !next;
  }

  function open() {
    if (isOpen) return;
    setOpen(true);
    // Foco al primer enlace del panel.
    const first = focusable()[0];
    if (first) first.focus();
  }

  function close({ returnFocus = true } = {}) {
    if (!isOpen) return;
    setOpen(false);
    if (returnFocus) toggle.focus();
  }

  // 1. Click en el botón: abre/cierra.
  toggle.addEventListener("click", () => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  });

  // 2. Cerrar al hacer click en un enlace del panel (navegación).
  links.forEach((link) => {
    link.addEventListener("click", () => close({ returnFocus: false }));
  });

  // 3. Cerrar al hacer click fuera del menú.
  document.addEventListener("click", (event) => {
    if (!isOpen) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    const insideToggle = toggle.contains(target);
    const insidePanel = panel.contains(target);
    if (!insideToggle && !insidePanel) {
      close();
    }
  });

  // 4. Cerrar con Escape y ciclar Tab dentro del panel (focus trap).
  document.addEventListener("keydown", (event) => {
    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Tab") {
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // 5. Cerrar al pasar a desktop (>= 640px): el panel no aplica.
  const desktop = window.matchMedia("(min-width: 640px)");
  const onBreakpoint = (event) => {
    if (event.matches && isOpen) {
      close({ returnFocus: false });
    }
  };
  if (typeof desktop.addEventListener === "function") {
    desktop.addEventListener("change", onBreakpoint);
  } else if (typeof desktop.addListener === "function") {
    // Navegadores antiguos (Safari < 14).
    desktop.addListener(onBreakpoint);
  }

  // 6. Referencia para navegadores sin matchMedia ni panel con id.
  if (panelId && toggle.getAttribute("aria-controls") !== panelId) {
    toggle.setAttribute("aria-controls", panelId);
  }

  return () => close({ returnFocus: false });
}