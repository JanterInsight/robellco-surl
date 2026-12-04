/* --------------------------------------------------------------------------
   Prueba de la validación y de la construcción del mailto: sin navegador.
   Importa las reglas REALES de js/components/form.js, así que un cambio de
   regla en el módulo se prueba aquí automáticamente.
   -------------------------------------------------------------------------- */

import {
  PHONE_RE,
  EMAIL_RE,
  validarNombre,
  validarTelefono,
  validarCorreo,
  validarMensaje,
  errorPara,
  construirMailto,
  construirWhatsapp,
} from "../js/components/form.js";

let fallas = 0;
function check(nombre, cond) {
  if (cond) {
    console.log("  ok   " + nombre);
  } else {
    console.log("  FALLA " + nombre);
    fallas = fallas + 1;
  }
}

console.log("validación:");

// Nombre requerido
check("nombre vacío es inválido", validarNombre("") !== "");
check("nombre con texto es válido", validarNombre("Ana") === "");

// Teléfono
check("teléfono vacío es inválido", validarTelefono("") !== "");
check("teléfono '123' es inválido", validarTelefono("123") !== "");
check("teléfono local '4800850' es válido", validarTelefono("4800850") === "");
check("teléfono cubano '+53 5 4800850' es válido", validarTelefono("+53 5 4800850") === "");
check("teléfono largo '53801234567' es válido", validarTelefono("53801234567") === "");
check("teléfono con texto es inválido", validarTelefono("llamame luego") !== "");
check("PHONE_RE acepta 7 y rechaza 6", PHONE_RE.test("1234567") && !PHONE_RE.test("123456"));

// Correo opcional
check("correo vacío es VÁLIDO (opcional)", validarCorreo("") === "");
check("correo 'roto' es inválido", validarCorreo("roto") !== "");
check("correo 'ana@correo.cu' es válido", validarCorreo("ana@correo.cu") === "");
check("correo 'a@b.c' es inválido (dominio corto)", validarCorreo("a@b.c") !== "");
check("EMAIL_RE exportado funciona", EMAIL_RE.test("x@y.zz") === true);

// Mensaje
check("mensaje vacío es inválido", validarMensaje("") !== "");
check("mensaje 'ab' es demasiado corto", validarMensaje("ab") !== "");
check("mensaje válido", validarMensaje("Quiero tinte") === "");

// Enrutado por tipo (lo que usa el formulario real)
check("errorPara('tel', '4800850') es válido", errorPara("tel", "4800850") === "");
check("errorPara('email', '') es válido (opcional)", errorPara("email", "") === "");
check("errorPara('textarea', '') es inválido", errorPara("textarea", "") !== "");
check("errorPara('text', 'Ana') es válido", errorPara("text", "Ana") === "");

/* --- construcción del mailto: ------------------------------------------- */
console.log("mailto:");
const destino = "robellcosurl@example.com";
const href = construirMailto(destino, {
  nombre: "Ana",
  telefono: "+53 5 4800850",
  email: "",
  mensaje: "Quiero tinte rubio",
});

check("href empieza con mailto:", href.indexOf("mailto:") === 0);
check("href contiene el destino", href.indexOf(destino) !== -1);

const subjectParam = href.slice(href.indexOf("subject=") + 8, href.indexOf("&body="));
check("subject trae el nombre", decodeURIComponent(subjectParam).indexOf("Ana") !== -1);

const bodyParam = href.slice(href.indexOf("body=") + 5);
const decodificado = decodeURIComponent(bodyParam);
check("body trae el nombre", decodificado.indexOf("Nombre: Ana") !== -1);
check("body trae el teléfono", decodificado.indexOf("Teléfono: +53 5 4800850") !== -1);
check("correo vacío muestra '-'", decodificado.indexOf("Correo: -") !== -1);
check("body trae el mensaje", decodificado.indexOf("Quiero tinte rubio") !== -1);
check("body no contiene saltos sin codificar", bodyParam.indexOf("\n") === -1);

// Con correo dado, debe aparecer
const href2 = construirMailto(destino, {
  nombre: "Beto",
  telefono: "4800850",
  email: "beto@correo.cu",
  mensaje: "Keratina",
});
check(
  "body trae el correo cuando existe",
  decodeURIComponent(href2.slice(href2.indexOf("body=") + 5)).indexOf(
    "Correo: beto@correo.cu",
  ) !== -1,
);

/* --- construcción del fallback WhatsApp: ------------------------------- */
console.log("whatsapp:");
const waHref = construirWhatsapp("5354800850", {
  nombre: "Ana",
  telefono: "+53 5 4800850",
  email: "",
  mensaje: "Quiero tinte rubio",
});

check("wa href empieza con https://wa.me/", waHref.indexOf("https://wa.me/") === 0);
check("wa href lleva el número", waHref.indexOf("https://wa.me/5354800850?") === 0);

const waText = decodeURIComponent(waHref.slice(waHref.indexOf("text=") + 5));
check("wa text trae el nombre", waText.indexOf("Nombre: Ana") !== -1);
check("wa text trae el teléfono", waText.indexOf("Teléfono: +53 5 4800850") !== -1);
check("wa text trae el mensaje", waText.indexOf("Quiero tinte rubio") !== -1);
check("wa text no contiene saltos sin codificar", waHref.slice(waHref.indexOf("body=")).indexOf("\n") === -1);

// El número se normaliza aunque venga con símbolos no dígitos.
check(
  "wa normaliza el número",
  construirWhatsapp("+53 5 4800850", { nombre: "x", mensaje: "hola" }).indexOf(
    "https://wa.me/5354800850?",
  ) === 0,
);

console.log("");
if (fallas === 0) {
  console.log("RESULTADO: todos los checks pasan");
  process.exit(0);
} else {
  console.log("RESULTADO: " + fallas + " checks fallan");
  process.exit(1);
}