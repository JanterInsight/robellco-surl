/* ==========================================================================
   gallery.js — galería con lightbox accesible
   Requisitos (SPEC.md):
   - Grid responsive con <img loading="lazy" decoding="async">
   - Lightbox simple en JS vanilla (modal con la imagen ampliada)
   - Cierre con Esc + navegación por teclado (← →)
   - alt descriptivo en cada imagen
   - prefers-reduced-motion
   ========================================================================== */

/**
 * Inicializa la galería y su lightbox sobre `root`.
 *
 * @param {ParentNode} root
 * @returns {{ close: () => void }}
 */
export function initGallery(root = document) {
  const grid = root.querySelector(".gallery__grid");
  if (!grid) {
    return { close: () => {} };
  }

  const triggers = Array.from(
    grid.querySelectorAll("[data-gallery-item]"),
  );
  if (triggers.length === 0) {
    return { close: () => {} };
  }

  const lightbox = root.querySelector(".lightbox");
  const image = root.querySelector(".lightbox__image");
  const caption = root.querySelector(".lightbox__caption");
  const closeButton = root.querySelector(".lightbox__close");
  const prevButton = root.querySelector("[data-lightbox=prev]");
  const nextButton = root.querySelector("[data-lightbox=next]");

  if (!lightbox || !image) {
    return { close: () => {} };
  }

  /** Índice de la imagen abierta. */
  let index = 0;
  /** Elemento que abrió el lightbox, para devolverle el foco al cerrar. */
  let opener = null;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  /** Datos de cada imagen, leídos del gatillo (fuente única: el marcado). */
  const items = triggers.map((trigger) => ({
    src: trigger.dataset.src || "",
    alt: trigger.dataset.alt || "",
    titulo: trigger.dataset.titulo || "",
  }));

  function render() {
    const item = items[index];
    if (!item) return;
    image.setAttribute("src", item.src);
    image.setAttribute("alt", item.alt);
    if (caption) {
      caption.textContent = item.titulo;
    }
    const total = items.length;
    if (prevButton) {
      prevButton.hidden = index <= 0 || total <= 1;
    }
    if (nextButton) {
      nextButton.hidden = index >= total - 1 || total <= 1;
    }
  }

  function open(triggerIndex, trigger) {
    index = triggerIndex;
    opener = trigger;
    render();
    lightbox.dataset.open = "true";
    // El marcado trae [hidden] para que no exista sin JS: se retira al abrir
    // y se devuelve al cerrar, así una sola fuente controla la visibilidad.
    if (lightbox.hasAttribute("hidden")) {
      lightbox.removeAttribute("hidden");
    }
    // Foco al botón de cierre para que Esc y Tab funcionen sin foco en el fondo.
    if (closeButton) {
      closeButton.focus();
    }
    document.body.style.overflow = "hidden";
  }

  function close() {
    if (lightbox.dataset.open !== "true") return;
    lightbox.dataset.open = "false";
    if (!lightbox.hasAttribute("hidden")) {
      lightbox.setAttribute("hidden", "");
    }
    document.body.style.overflow = "";
    if (opener && typeof opener.focus === "function") {
      opener.focus();
    }
  }

  function step(delta) {
    const next = index + delta;
    if (next < 0 || next >= items.length) return;
    index = next;
    render();
  }

  // 1. Abrir desde cada gatillo de la retícula.
  triggers.forEach((trigger, i) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      open(i, trigger);
    });
  });

  // 2. Cerrar con el botón.
  if (closeButton) {
    closeButton.addEventListener("click", close);
  }

  // 3. Navegar con los botones anterior/siguiente.
  if (prevButton) prevButton.addEventListener("click", () => step(-1));
  if (nextButton) nextButton.addEventListener("click", () => step(1));

  // 4. Teclado: Esc cierra, flechas navegan, Tab queda atrapado.
  lightbox.addEventListener("keydown", (event) => {
    switch (event.key) {
      case "Escape":
        event.preventDefault();
        close();
        break;
      case "ArrowLeft":
        event.preventDefault();
        step(-1);
        break;
      case "ArrowRight":
        event.preventDefault();
        step(1);
        break;
      case "Tab": {
        // Ciclo completo: botones de control + la imagen (tabindex="0"),
        // así el usuario de teclado puede enfocar la imagen ampliada
        // (WCAG 2.4.3 / 4.1.2). Los botones ocultos quedan fuera.
        const focusables = Array.from(
          lightbox.querySelectorAll(
            "button:not([disabled]), .lightbox__image",
          ),
        ).filter((el) => !el.hidden && el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        break;
      }
      default:
        break;
    }
  });

  // 5. Click en el fondo (no en la imagen) cierra.
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      close();
    }
  });

  // 6. Swipe en móvil: deslizar izquierda/derecha navega.
  let touchStartX = 0;
  let touchStartY = 0;
  lightbox.addEventListener(
    "touchstart",
    (event) => {
      const touch = event.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    },
    { passive: true },
  );
  lightbox.addEventListener(
    "touchend",
    (event) => {
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      // Sólo si el gesto es predominantemente horizontal.
      if (Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
      step(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );

  // 7. Marcado: expone si el movimiento está reducido (para depuración/tests).
  lightbox.dataset.reduceMotion = reduceMotion.matches ? "true" : "false";

  return { close };
}