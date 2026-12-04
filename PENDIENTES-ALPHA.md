# PENDIENTES-ALPHA — Robellco SURL

> Cada `<!-- TODO(alpha): ... -->` en el código tiene su entrada aquí. Nada se olvida.

---

## Contenido y datos reales

- [ ] **Fotos reales del negocio** — reemplazar todos los placeholders SVG en `assets/images/` (hero + 6 galería) por fotos reales de productos, local y trabajos.
  - `assets/images/hero-placeholder.svg` → foto real de productos Robellco.
  - `assets/images/galeria-1.svg` … `galeria-6.svg` → fotos reales de tintes, keratina, shampoo, peróxido, desodorantes, cuidado capilar.
- [ ] **Email real del negocio** — cuando se confirme, añadir `action="mailto:<correo>"` al `<form data-contact-form>` de `index.html` y completar `data/negocio.json`. Hasta entonces el formulario envía por WhatsApp (`data-whatsapp-numero`), canal real y confirmado.
- [ ] **Horario real** — los bloques "pendiente de confirmar" se retiraron de la UI (sección contacto y footer muestran solo datos reales); al confirmar el horario se añade el bloque (hay `TODO(alpha)` en `index.html`) y `openingHoursSpecification` al JSON-LD.
- [ ] **Redes sociales reales** — el bloque del footer se retiró de la UI (hay `TODO(alpha)` en `index.html`); al confirmar las redes se añaden enlaces reales en el footer y en `data/negocio.json`.
- [ ] **Precios reales** — si el cliente quiere mostrar precios, añadirlos a `data/negocio.json` y tarjetas de servicios.
- [ ] **Testimonios reales** — si hay reseñas verificadas, añadir sección y JSON-LD `Review`.

---

## SEO y metadatos

- [ ] **URL canónica** — los metadatos con placeholder se retiraron de `index.html` (`og:url`, JSON-LD `url`); tras el deploy se añade la URL pública real en Open Graph y JSON-LD (hay `TODO(alpha)` en `index.html`).
- [ ] **Sitemap.xml** — generar y subir a `docs/sitemap.xml`; añadir a `robots.txt`.
- [ ] **Google Search Console** — registrar propiedad, enviar sitemap.
- [ ] **Google Analytics / Matomo** — añadir snippet en `<head>` (hoy comentado como `<!-- TODO(alpha): Google Analytics -->`).

---

## Dominio y despliegue

- [ ] **Dominio propio** — comprar dominio (p. ej. `robellco.com`), configurar DNS, añadir `CNAME` en `docs/`, activar "Enforce HTTPS" en GitHub Pages.
- [ ] **Certificado SSL** — GitHub Pages lo provee automáticamente tras verificar el dominio.
- [ ] **Redirecciones** — si cambia la URL canónica, configurar redirecciones 301.

---

## Funcionalidades

- [ ] **Formulario con backend real** — migrar de `mailto:` a Formspree / Netlify Functions / Cloudflare Workers / backend propio para no depender del cliente de correo.
- [ ] **CMS / edición de contenido** — conectar `data/negocio.json` a un CMS headless (Netlify CMS, CloudCMS, Forestry, TinaCMS) o panel admin simple.
- [ ] **i18n / Multi-idioma** — estructura de textos en objetos/JSON lista para español/inglés si el negocio lo requiere.
- [ ] **Reservas / citas** — integrar calendario (Cal.com, Calendly, o propio) para agendar servicio de keratina/tintes.
- [ ] **Pagos / e-commerce** — carrito + pasarela (Stripe, MercadoPago, transferencia) si se vende online.
- [ ] **Newsletter / lead capture** — formulario de suscripción con double opt-in.
- [ ] **Chat en vivo** — widget tipo Tawk.to, Crisp, o WhatsApp Business API.

---

## Accesibilidad y calidad

- [ ] **Auditoría completa WCAG 2.1 AA** — con herramienta automática (axe, Lighthouse) + revisión manual.
- [ ] **Pruebas con usuarios reales** — test de usabilidad con 3–5 personas del target (clientes holguineros móviles).
- [ ] **Optimización de imágenes** — WebP/AVIF con `srcset`, `picture`, lazy loading nativo ya implementado.
- [ ] **Service Worker / PWA** — `manifest.json`, `sw.js` para offline-first y "Añadir a pantalla de inicio".

---

## Rendimiento

- [ ] **Lighthouse CI** — integrar en GitHub Actions para que cada PR pase Performance > 90.
- [ ] **Bundle analysis** — aunque es vanilla, auditar CSS/JS no usado (actualmente 0 dependencias).
- [ ] **Preload / prefetch** — `rel="preload"` para fuentes críticas y hero image.

---

## Mantenimiento

- [ ] **Dependencias** — aunque hoy no hay `package.json`, documentar la decisión "vanilla" en README y revisar cada 6 meses si surge necesidad de tooling.
- [ ] **Backups** — GitHub es el backup; exportar `data/negocio.json` periódicamente.
- [ ] **Monitoring** — uptime (UptimeRobot, Better Uptime) + alertas de 404/500.

---

## Meta

- [ ] **Contrato firmado** — esta beta se entrega al cliente para cerrar la venta del servicio Alpha.
- [ ] **Facturación** — emitir factura por el desarrollo Alpha acordado.
- [ ] **Soporte post-venta** — definir SLA (tiempo de respuesta, horas de mantenimiento incluidas).

---

*Generado automáticamente desde los `<!-- TODO(alpha): ... -->` en el código. Cada vez que se añade uno en el código, añádelo aquí.*