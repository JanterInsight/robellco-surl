# odd/tasks/robellco-surl-landing.md

> Feature: landing page beta de demostración para Robellco SURL (HTML/CSS/JS vanilla, GitHub Pages, mobile-first).
> Documento de especificación que leen los subagentes, en orden: `## Specs` → `## Tasks` → `## Log`.

## Specs

- **S1** — "La pagina web es mobile first y responsive" (pedido explícito del usuario; recordatorio repetido en su propio mensaje).
- **S2** — "vas a utilizar la skill de impeccable" (la skill de diseño gobierna cada paso visual, no la arquitectura).
- **S3** — "Planea la implementacion de la pagina web." (el pedido original; el plan se materializó en `PLAN.md` y quedó aprobado con "arpuebo" = "apruebo").
- **S4** — Stack vanilla regla dura: "prohibido usar frameworks (React, Vue, Astro, Tailwind CLI, etc.). Solo HTML5, CSS3 y JavaScript (ES6+) puro. Sin package.json obligatorio, sin npm/build steps." (SPEC.md).
- **S5** — WhatsApp: "Visible siempre (mobile y desktop), fixed bottom-right. Enlace: https://wa.me/5354800850. Icono SVG + texto 'Escríbenos por WhatsApp'." (SPEC.md).
- **S6** — "Los campos con valor no identificado deben marcarse como 'Pendiente de confirmar con el cliente' y NO inventarse." (SPEC.md).
- **S7** — Breakpoints: "Mobile: < 640px (mobile-first). Tablet: 640px–1024px. Desktop: > 1024px." (SPEC.md).
- **S8** — Accesibilidad: "Contraste AA (4.5:1 texto normal). Labels en inputs, foco visible (:focus-visible), navegación por teclado. aria-label en icon buttons." (SPEC.md).
- **S9** — Galería: "Grid responsive con <img loading=\"lazy\" decoding=\"async\">. Lightbox simple en JS vanilla (modal con la imagen ampliada, cierre con Esc). alt descriptivo en cada imagen." (SPEC.md).
- **S10** — Formulario: "Envío vía mailto: con subject y body prellenados, o Formspree/Formsubmit. Validación en cliente (JS nativo, checkValidity() o regex). Mensaje de éxito/error amigable. No usar alert(); feedback inline." (SPEC.md).
- **S11** — SEO: "<title>, meta description, meta viewport. Open Graph: og:título, og:description, og:image. JSON-LD LocalBusiness con nombre, dirección, teléfono y horario." (SPEC.md).
- **S12** — Deploy: "Opción A (recomendada para proyecto privado simple): rama main con la carpeta /docs como fuente en Settings → Pages → Deploy from a branch → main /docs." (SPEC.md).
- **S13** — Lighthouse objetivo: "Performance > 90, Accessibility > 90" (SPEC.md).
- **S14** — Dirección visual elegida por el usuario: **Neubrutalist Beauty** (challenger #3 del `concept-seed` de impeccable), con raises de darkroom: revelación secuencial 150ms, marigold como acento hover/focus, CTA WhatsApp como punto de no retorno. Contrato en `.impeccable/surfaces/index.html.md`.
- **S15** — Decisiones del usuario registradas: stack HTML/CSS/JS plano; deploy en otra cuenta (perfil `github.com/JanterInsight`); placeholders en beta, fotos reales en Alpha; formulario **pendiente** de definir (`mailto:` vs Formspree).
- **S16** — "Todo lo que se deje para alpha debe tener un <!-- TODO(alpha): ... --> en código y/o una nota en PENDIENTES-ALPHA.md" (BETA-GUIDE.md).

## Tasks

- **T1** — Tracking ODD + rama `feature/lp-robellco-surl`. Spec: S3. Commit: `chore: ODD tracking and feature branch setup`.
- **T2** — Fase 0: `css/tokens.css` (revisado/validado) + `base.css` + `main.css`. Spec: S4, S7, S8, S14. Commit: `feat: design tokens and base layout`.
- **T3** — Fase 1: `index.html` semántico + header sticky + hero + menú hamburguesa (`menu.js`). Spec: S1, S2, S5, S14. Commit: `feat: sticky header, hero and mobile menu`.
- **T4** — Fase 2: servicios (cards + iconos SVG) + galería lazy + lightbox (`gallery.js`). Spec: S1, S9, S2. Commit: `feat: services grid and gallery with lightbox`.
- **T5** — Fase 3: sobre nosotros + contacto/ubicación (mapa + formulario + horario pendiente) + footer + botón WhatsApp flotante (`form.js`, `whatsapp.js`). Spec: S5, S6, S10, S2. Commit: `feat: about, contact and floating WhatsApp`.
- **T6** — Fase 4: `data/negocio.json` + render desde datos + SEO/OG/JSON-LD/favicon + accesibilidad AA. Spec: S6, S8, S11, S13, S2. Commit: `feat: business data, SEO metadata and a11y pass`.
- **T7** — Fase 5: copia a `docs/`, `404.html`, `robots.txt`, `README.md`, `PENDIENTES-ALPHA.md`, revisión final impeccable (detector + finish review). Spec: S12, S16, S13. Commit: `chore: pages deploy scaffold and alpha deferrals`.

## Log

- **L1** (usuario, original): "Planea la implementacion de la pagina web. vas a utilizar la skill de impeccable. Recuerda que la pagina web es mobile first y responsive"
- **L2** (usuario, decisión 1): stack "HTML/CSS/JS plano (recomendado)" — sin build, sin package.json.
- **L3** (usuario, decisión 2): deploy en otra cuenta → perfil `https://github.com/JanterInsight` (nombre de repo y visibilidad siguen pendientes).
- **L4** (usuario, decisión 3): "Placeholders ahora, fotos reales en Alpha".
- **L5** (agente, impeccable): `concept-seed` asignó index 6 (Darkroom/Safelight); challenger #3 Neubrutalist Award-Grade gana en identificación de audiencia y claridad de producto.
- **L6** (usuario, elección de dirección): eligió "Neubrutalist Beauty (GANADOR) — Recomendada" sobre Darkroom asignada, pick tropical y canon.
- **L7** (agente): escritos `PRODUCT.md`, `.impeccable/surfaces/index.html.md` (direction contract) y `PLAN.md`; borradores de carpetas `css/ js/ assets/ data/ docs/` y `css/tokens.css` sin código de producto.
- **L8** (usuario, aprobación): "arpuebo" (apruebo) → autoriza implementación del plan aprobado, Fase 0 en adelante.
- **L9** (agente, pendiente): definir envío del formulario — `mailto:` puro o Formspree/Formsubmit (decisión de producto, no bloquea Fases 0–4).