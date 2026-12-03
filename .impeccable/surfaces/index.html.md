# Surface Brief: index.html

## Scope & Mode

**Primary target:** `index.html` (landing page)
**Visitor mode:** Persuade — the visitor decides and acts; design is the product.
**Audience:** clientes finales en Holguín, Cuba (mobile-first, conexión variable) que buscan productos de belleza capilar con entrega a domicilio.
**Job:** ver catálogo, confiar en el negocio, hacer click en WhatsApp y pedir.
**Action:** CTA principal "Escríbenos por WhatsApp" → `wa.me/5354800850`.
**Proof/content:** datos reales del negocio (MEP registrado, WhatsApp verificado, cobertura municipal, producción propia), catálogo 4–6 productos, galería placeholders, mapa Holguín.
**Constraints:** vanilla HTML/CSS/JS sin build, GitHub Pages `/docs`, Lighthouse >90, contraste AA, mobile-first, `prefers-reduced-motion`.

## Direction Contract

### THESIS
Una landing page **neubrutalista de belleza** que niega el hero centrado genérico: la oferta se expone en bloques de color sólido (rosa vivo, naranja marigold, lima) sobre fondo off-white, cada uno encerrado en borde negro grueso (4px) y sombra offset dura (8px/8px). El CTA WhatsApp no es un botón más — es una loseta física que al pulsarse **se hunde en su propia sombra** (transform: translate(4px, 4px) + shadow collapse), dando feedback táctil inconfundible. La jerarquía no nace del spacing sino del **peso visual**: bloques mayores = más importantes. Rechaza el "hero + 3 cards" por una **composición de losetas desiguales** donde cada sección es un bloque neubrutalista con su color de identidad.

### OWN-WORLD
**Paleta:** `--bg: #FAFAF9` (off-white cálido), `--ink: #1A1A1A` (near-black), `--border: #1A1A1A` (true black 4px), `--shadow: 8px 8px 0 0 #1A1A1A` (hard offset).
**Colores de sección (identidad por bloque):**
- Hero/CTA: `--rosa-vivo: #FF2D6F` (hot pink) — WhatsApp principal
- Servicios: `--naranja-marigold: #FFB300` (marigold) — catálogo productos
- Galería: `--lima: #A8E600` (lime) — trabajos/fotos
- Contacto/Mapa: `--verde-whatsapp: #25D366` (WhatsApp green) — ubicación + formulario
- Footer: `--violeta: #7C3AED` (violet) — cierre marca
**Tipografía:** `--display: "Space Grotesk", system-ui, sans-serif` (chunky grotesk, tight tracking, few decisive sizes: 48/32/24/16). `--body: "DM Sans", system-ui, sans-serif` (workhorse, 16px/1.6).
**Componentes:** Bordes 4px sólidos en TODO (cards, botones, inputs, imágenes). Sombra offset 8px/8px en reposo; en `:active` → `transform: translate(4px, 4px); box-shadow: 4px 4px 0 0 #1A1A1A`. Focus visible: outline 3px solid `--ink` + outline-offset 2px. Radio 0 (esquinas vivas) — la dureza es la marca.
**Iconos:** SVG inline, trazo 2.5px, `--ink` color, tamaño 24px base.

### STORY
El visitante aterriza y en **un vistazo** entiende: "Robellco SURL — productos de belleza capilar en Holguín, entrego a domicilio, te escribo por WhatsApp ya". No hay ambigüedad: el bloque rosa vivo (hero) grita el headline y el CTA WhatsApp; el bloque marigold (servicios) muestra 4–6 losetas de producto con icono + título; el bloque lima (galería) invita a ver fotos; el bloque verde (contacto) da mapa + formulario + horario. La navegación es **escaneo por color**, no lectura lineal. Cada bloque es una promesa visual: color = categoría. La confianza nace de la **crudeza honesta** — bordes duros, sombras físicas, sin gradientes ni glassmorphism — que dice "esto es real, no una plantilla". El visitante cree porque el diseño **no intenta gustar, intenta funcionar**.

### FIRST VIEWPORT (360px mobile)
```
┌─────────────────────────────────────┐
│  ████████████████████████████████  │  ← Sticky header: logo + hamburger (borde negro)
│  █  ROBELLCO SURL         ☰  █  │
├─────────────────────────────────────┤
│  ████████████████████████████████  │  ← HERO BLOCK (rosa vivo #FF2D6F)
│  █  Productos de belleza       █  │     Headline 48px Space Grotesk
│  █  y cuidado capilar en       █  │     Subheadline 20px DM Sans
│  █  Holguín                     █  │
│  █                             █  │
│  █  ┌───────────────────────┐  █  │     CTA BUTTON: 100% width mobile
│  █  █ Escríbenos por      █  █  │     "Escríbenos por WhatsApp"
│  █  █ WhatsApp  ▸         █  █  │     Press → se hunde 4px
│  █  └───────────────────────┘  █  │
│  ████████████████████████████████  │
├─────────────────────────────────────┤
│  ████████████████████████████████  │  ← SERVICIOS BLOCK (marigold #FFB300)
│  █  Nuestros productos          █  │     Título sección 32px
│  █  ┌──────┐ ┌──────┐ ┌──────┐  █  │     3 cards visibles (scroll hint)
│  █  █ 🎨 █ █ 💇 █ █ 🧴 █  █  │     Icono 32px + título 20px + 1 línea
│  █  █Tintes█ █Kerati█ █Shampoo█  █  │
│  █  └──────┘ └──────┘ └──────┘  █  │
│  ████████████████████████████████  │
├─────────────────────────────────────┤
│  ████████████████████████████████  │  ← GALERÍA BLOCK (lima #A8E600)
│  █  Trabajos recientes           █  │     2 thumbnails + "Ver más"
│  █  ┌──────┐ ┌──────┐            █  │
│  █  █ img█ █ █ img█ █            █  │
│  █  └──────┘ └──────┘            █  │
│  ████████████████████████████████  │
├─────────────────────────────────────┤
│  ████████████████████████████████  │  ← WHATSAPP FLOTANTE (fixed bottom-right)
│  █  █████████████████████████  █  │     Verde WhatsApp #25D366 + icono + texto
│  ████████████████████████████████  │     Pulse sutil @keyframes
└─────────────────────────────────────┘
```
**Primary action:** Botón WhatsApp en hero (100% ancho móvil) + botón flotante sticky. Ambos `wa.me/5354800850`.

### FORM
**Chosen form:** Challenger 3 — `neubrutalist-award-grade` (SOURCE ID: `neubrutalist-award-grade`).
**Position:** Winner (beats assigned direction on audience identification + product clarity).
**SEED REFERENCE:** `seed:ffb653eaedc2e4f7` (from concept-seed roll key `9eb451768358706ce7b4cb206b877f10`).
**Raises from assigned direction (darkroom):**
- `darkroom's sequential revelation discipline` → hero revela headline→subhead→CTA en 3 beats (staggered 150ms)
- `darkroom's amber material warmth` → `--amber: #FFB300` (marigold) usado como hover/focus accent en todo el sistema
- `darkroom's irreversible progress metaphor` → WhatsApp CTA como "punto de no retorno" visual (color único, no se repite)

### FINISH
unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.