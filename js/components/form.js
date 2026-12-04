/* ==========================================================================
   form.js — validación y envío del formulario de contacto
   Requisitos (SPEC.md):
   - Validación en cliente con JS nativo (checkValidity() / regex)
   - Mensaje de éxito/error amigable
   - NUNCA alert(): feedback inline
   - Sin backend: si el formulario trae action="mailto:<correo>", el pedido
     arma un correo; si no (correo aún sin confirmar), cae a WhatsApp, que
     es el canal real y confirmado del negocio.

   Las reglas de validación y la construcción de los enlaces viven como
   funciones puras exportadas: así la prueba (tests/form-mailto.test.mjs)
   verifica la regla REAL, no una copia que se desincroniza.
   ========================================================================== */

/** Teléfono: 7+ caracteres de dígitos y separadores habituales.
 *  Cuba: fijos y móviles locales son de 7 a 8 dígitos (el propio número del
 *  negocio, +53 5 4800850, tiene 7 dígitos locales), por eso el mínimo es 7
 *  y no 8: rechazar el número local del negocio habría sido un error real. */
export const PHONE_RE = /^[+]?[\d\s().-]{7,}$/;

/** Correo mínimo razonable. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Nombre: obligatorio.
 * @param {string} valor
 * @returns {string} Mensaje de error, o "" si es válido.
 */
export function validarNombre(valor) {
  return valor.trim() === "" ? "Escribí tu nombre." : "";
}

/**
 * Teléfono: obligatorio y con forma de teléfono.
 * @param {string} valor
 * @returns {string} Mensaje de error, o "" si es válido.
 */
export function validarTelefono(valor) {
  if (valor.trim() === "") return "Escribí un teléfono para poder responderte.";
  return PHONE_RE.test(valor) ? "" : "Escribí un teléfono válido (solo números, mínimo 7).";
}

/**
 * Correo: opcional, pero si está escrito debe tener forma de correo.
 * @param {string} valor
 * @returns {string} Mensaje de error, o "" si es válido.
 */
export function validarCorreo(valor) {
  if (valor.trim() === "") return "";
  return EMAIL_RE.test(valor) ? "" : "Revisá el correo: falta la @ o el dominio.";
}

/**
 * Mensaje: obligatorio, con un mínimo de sentido.
 * @param {string} valor
 * @returns {string} Mensaje de error, o "" si es válido.
 */
export function validarMensaje(valor) {
  if (valor.trim() === "") return "Contanos qué producto necesitás.";
  return valor.trim().length < 4 ? "Contanos un poco más." : "";
}

/**
 * Regla de error por tipo de campo. Devuelve "" si el valor es válido.
 * @param {string} tipo 'text' | 'tel' | 'email' | 'textarea'
 * @param {string} valor
 * @returns {string}
 */
export function errorPara(tipo, valor) {
  if (tipo === "tel") return validarTelefono(valor);
  if (tipo === "email") return validarCorreo(valor);
  if (tipo === "textarea") return validarMensaje(valor);
  return validarNombre(valor);
}

/**
 * Arma el href mailto: con subject y body codificados.
 *
 * @param {string} destino Correo sin el prefijo "mailto:".
 * @param {{nombre?: string, telefono?: string, email?: string, mensaje?: string}} datos
 * @returns {string} href completo, listo para asignar a window.location.
 */
export function construirMailto(destino, datos) {
  const get = (clave) => (datos && datos[clave]) || "";
  const subject = "Pedido web Robellco SURL — " + get("nombre");
  const cuerpo = [
    "Pedido desde la web de Robellco SURL",
    "",
    "Nombre: " + (get("nombre") || "-"),
    "Teléfono: " + (get("telefono") || "-"),
    "Correo: " + (get("email") || "-"),
    "",
    "Mensaje:",
    get("mensaje") || "-",
    "",
    "-- Enviado desde el formulario de contacto del sitio.",
  ].join("\n");

  return (
    "mailto:" +
    destino +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(cuerpo)
  );
}

/**
 * Arma el href de WhatsApp con el pedido prellenado (fallback sin correo).
 *
 * @param {string} numero Número en formato internacional sin "+" (ej. "5354800850").
 * @param {{nombre?: string, telefono?: string, email?: string, mensaje?: string}} datos
 * @returns {string} href completo de wa.me, listo para abrir.
 */
export function construirWhatsapp(numero, datos) {
  const get = (clave) => (datos && datos[clave]) || "";
  const cuerpo = [
    "Pedido desde la web de Robellco SURL",
    "",
    "Nombre: " + (get("nombre") || "-"),
    "Teléfono: " + (get("telefono") || "-"),
    "Correo: " + (get("email") || "-"),
    "",
    "Mensaje:",
    get("mensaje") || "-",
  ].join("\n");

  return (
    "https://wa.me/" +
    String(numero).replace(/\D/g, "") +
    "?text=" +
    encodeURIComponent(cuerpo)
  );
}

/**
 * Inicializa el formulario: validación inline y envío por correo (si hay
 * destino) o por WhatsApp (fallback con el canal confirmado del negocio).
 *
 * @param {ParentNode} root
 * @returns {{ reset: () => void }}
 */
export function initForm(root = document) {
  const form = root.querySelector("form[data-contact-form]");
  if (!form) {
    return { reset: () => {} };
  }

  // Marca de diagnóstico (y para pruebas): el componente quedó enganchado.
  form.dataset.formReady = "true";

  const status = form.querySelector("[data-status]");
  const submit = form.querySelector('button[type="submit"]');

  /** Campo requerido o con regla propia (los [required] y el correo). */
  const validables = Array.from(
    form.querySelectorAll(
      "input[required], textarea[required], input[type=email]",
    ),
  );

  /** Destino del correo (mailto:) sin el prefijo. Vacío = sin configurar. */
  const destino = (form.getAttribute("action") || "").replace(/^mailto:/, "");

  /** Número de WhatsApp de respaldo (canal confirmado del negocio). */
  const waNumero = (form.getAttribute("data-whatsapp-numero") || "").replace(
    /\D/g,
    "",
  );

  /** Contenedor .field del input, para marcar el error visual. */
  const fieldOf = (input) => /** @type {HTMLElement|null} */ (
    input.closest(".field")
  );

  /** Tipo de regla que le toca al input. */
  function tipoDe(input) {
    if (input.tagName === "TEXTAREA") return "textarea";
    if (input.type === "tel") return "tel";
    if (input.type === "email") return "email";
    return "text";
  }

  /** Pinta el error de un campo en la UI. Devuelve si es válido. */
  function paint(input) {
    const field = fieldOf(input);
    const message = errorPara(tipoDe(input), input.value);
    if (field) {
      field.dataset.invalid = String(message !== "");
      // Escribir el texto (aunque sea el mismo) dispara el role="alert"
      // del mensaje: el lector de pantalla lo anuncia al aparecer.
      const error = field.querySelector(".field__error");
      if (error) {
        error.textContent = message;
      }
    }
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
  }

  // Validación al salir del campo: no molesta mientras se escribe.
  validables.forEach((input) => {
    input.addEventListener("blur", () => paint(input));
    // Limpiar el error mientras se corrige (pero no marcarlo prematuramente).
    input.addEventListener("input", () => {
      if (fieldOf(input)?.dataset.invalid === "true") paint(input);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // 1. Validar todo antes de intentar el envío. El correo es opcional,
    //    pero si está escrito debe ser válido.
    const invalidos = validables.filter((input) => !paint(input));

    if (invalidos.length > 0) {
      if (status) {
        status.dataset.state = "error";
        status.textContent =
          "Revisá los campos marcados: falta " +
          (invalidos.length === 1
            ? "uno obligatorio."
            : invalidos.length + " campos obligatorios.");
      }
      if (invalidos[0] && typeof invalidos[0].focus === "function") {
        invalidos[0].focus();
      }
      return;
    }

    // 2. Destino: correo real si el formulario trae action="mailto:"; si no
    //    (correo aún sin confirmar), WhatsApp — canal real y confirmado.
    //    Si tampoco hay número: informar, no romper en silencio.
    const data = new FormData(form);
    const pedido = {
      nombre: String(data.get("nombre") || ""),
      telefono: String(data.get("telefono") || ""),
      email: String(data.get("email") || ""),
      mensaje: String(data.get("mensaje") || ""),
    };

    let href = "";
    if (destino) {
      href = construirMailto(destino, pedido);
    } else if (waNumero) {
      href = construirWhatsapp(waNumero, pedido);
    } else {
      if (status) {
        status.dataset.state = "error";
        status.textContent =
          "El envío no está configurado todavía. Usá WhatsApp, por favor.";
      }
      return;
    }

    if (status) {
      status.dataset.state = "ok";
      status.textContent = destino
        ? "Listo. Abrimos tu aplicación de correo con el mensaje preparado: solo tenés que tocar Enviar. Si no abre, escribinos por WhatsApp."
        : "Listo. Abrimos WhatsApp con tu pedido ya escrito: solo tenés que tocar Enviar.";
    }

    // 3. Desactivar el botón un instante para no enviar dos veces.
    if (submit) {
      submit.disabled = true;
      window.setTimeout(() => {
        submit.disabled = false;
      }, 4000);
    }

    // 4. Abrir el destino: el correo en la misma pestaña (como antes);
    //    WhatsApp en pestaña nueva, igual que los enlaces wa.me del sitio.
    if (destino) {
      window.location.href = href;
    } else {
      window.open(href, "_blank", "noopener");
    }
  });

  return {
    reset: () => {
      form.reset();
      validables.forEach((input) => paint(input));
      if (status) {
        delete status.dataset.state;
        status.textContent = "";
      }
    },
  };
}