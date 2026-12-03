# PLAN DE IMPLEMENTACIÓN — Robellco SURL

> Landing page beta de demostración. Vanilla HTML/CSS/JS, GitHub Pages, **mobile-first y responsive**.
> Estado: **PROPUESTO** — requiere aprobación del usuario antes de escribir código de producto.
> Fuentes: `SPEC.md` (qué construir), `BETA-GUIDE.md` (cómo), `PRODUCT.md` (verdad de producto), `.impeccable/surfaces/index.html.md` (contrato de dirección).

---

## 0. Resumen ejecutivo

| Campo | Valor |
|-------|-------|
| Superficie | 1 landing page (`index.html`), vanilla estática |
| Stack | HTML5 + CSS3 + JavaScript ES6+ puro. Sin build, sin `package.json`, sin dependencias obligatorias |
| Deploy | GitHub Pages, rama `main`, carpeta `/docs` como fuente |
| Repo destino | `JanterInsight/robellco-surl` (**pendiente de confirmar**: nombre exacto y visibilidad pública) |
| Dirección visual | **Neubrutalist Beauty** (challenger #3 del `concept-seed`, ganó sobre la dirección asignada Darkroom) |
| Modo del visitante | **Persuade** — debe vender en el primer viewport |
| Presupuesto | Lighthouse Performance > 90, Accessibility > 90 |
| Unidades de trabajo | 16 tareas, agrupadas en 6 fases de commit |

**Veredicto de diseño (impeccable).** El `concept-seed` asignó "Darkroom / Safelight" (luz ámbar, grises plata, revelado fotográfico). La pesé fusionada con Robellco y ganó el challenger 3, **Neubrutalist Award-Grade**, en ambos ejes:

| Axis | Darkroom (asignada) | Neubrutalist Beauty (challenger) |
| --- | --- | --- |
| Identificación de audiencia | Metáfora técnica de laboratorio; el cliente cubano no se reconoce en un cuarto oscuro | Color rosa vivo + bloques físicos = rubro belleza reconocible al instante |
| Claridad de producto | Estaciones lineales esconden el catálogo tras una narrativa de proceso | Losetas por color = cada categoría es un bloque evidente |

**Raises** que tomé prestados de la dirección descartada (disciplina, no ropa):
- **Revelación secuencial** (stagger 150ms) para el hero, del darkroom.
- **Calidez ámbar** (`--color-marigold`) como acento de hover/focus en todo el sistema, del safelight.
- **Punto de no retorno**: el CTA WhatsApp usa un color que no se repite en ninguna otra parte.

Los demás challengers quedaron **declined**:
- *Ciudad soñada durmiente* — pierde ambos ejes: la audiencia no lee geometría surrealista como catálogo de shampoo.
- *Miura-fold deployable* — pierde ambos: es sistema aeroespacial, no belleza.
- *Linócut broadside* — pierde identificación (una huelga sindical no vende keratina) pero su **disciplina de bloque tallado** ya está en mi raise de "un color dominante por pantalla".
- *Jackfield normalled* — pierde ambos: es lenguaje de operador de estudio, no de consumidora final.

---

## 1. Arquitectura

### 1.1 Principios que gobiernan el código

1. **Mobile-first de verdad.** El CSS base es la versión de 360px. Cada `@media (min-width: ...)` añade, nunca degrada. Ninguna regla se escribe en desktop-first para "bajar" a móvil.
2. **Un archivo, un trabajo.** `tokens` (variables) → `base` (reset y utilidades) → `components` (piezas reutilizables) → `sections` (composición de página). Cascada en ese orden vía `main.css`.
3. **Datos fuera del marcado.** Todo contenido variable sale de `data/negocio.json`. Nada crítico hardcodeado en HTML (preparado para CMS en Alpha).
4. **JS por módulo, sin frameworks.** Cada comportamiento es un módulo ES con `init(root)`, sin estado global compartido.
5. **Accesibilidad desde el marcado, no desde el final.** Semántica, labels y focus antes de cualquier pulido visual.
6. **Progresivo.** Sin JS, la página sigue siendo navegable y el enlace WhatsApp funciona.

### 1.2 Mapa de archivos

```
robellco-surl/
├── index.html                 # Única página. Semántica + SEO + JSON-LD + OG
├── 404.html                   # Página de error, mismo mundo visual
├── robots.txt
├── README.md                  # Incl. pasos CNAME para dominio propio (Alpha)
│
├── css/
│   ├── tokens.css             # [YA ESCRITO como borrador] variables: color, tipo, espacio, borde, sombra, motion
│   ├── base.css               # reset, box-sizing, tipografía base, container, utilidades, focus, reduced-motion
│   ├── components.css         # header, nav, hero, cards, botones, footer, whatsapp-float, form, lightbox
│   ├── sections.css           # composición por sección (hero/servicios/galería/contacto/footer) + breakpoints
│   └── main.css               # @import en orden de cascada
│
├── js/
│   ├── main.js                # orquestación: initMenú, initGalería, initFormulario, initWhatsApp
│   └── components/
│       ├── menu.js            # hamburguesa <640px: apertura/cierre, focus, aria-expanded, click fuera, Esc
│       ├── gallery.js         # lightbox: modal, teclado (Esc/←/→), swipe, foco atrapado, lazy
│       ├── form.js            # validación nativa inline, éxito/error, arma mailto
│       └── whatsapp.js        # construye enlaces wa.me/5354800850 con mensaje prellenado
│
├── data/
│   └── negocio.json           # fuente única de contenido del negocio
│
├── assets/
│   ├── images/                # [PLACEHOLDER en beta] fotos reales en Alpha
│   └── icons/                 # SVG inline (tintes, keratina, shampoo, desodorante, peroxido, cabello)
│
├── docs/                      # [COPIA de deploy] GitHub Pages sirve esta carpeta
│
└── .impeccable/               # autoridad de diseño (committed)
    ├── config.json            # buildPath registrado
    ├── surfaces/index.html.md # direction contract
    └── design.json            # tokens + componentes (lo escribe el documenter)
```

**Nota sobre `docs/`.** LaSPEC pide `/docs` como fuente de Pages. Decisión: **copiar artefactos a `docs/` en el paso de deploy**, no autor duplicada en paralelo. Se documenta en README el comando para no divergir; alternativa válida si se prefiere: servir desde raíz con rama `gh-pages`.

### 1.3 Sistema visual (ya definido, listo para construir)

**Materiales:** fondo off-white `#FAFAF9`, tinta near-black `#1A1A1A`, borde `4px solid` en todo, sombra `8px 8px 0 0` (sin blur), radio **0**.

**Identidad por color de bloque:**

| Sección | Color | Texto sobre él | Rol |
|---------|-------|----------------|-----|
| Hero + CTA principal | `--color-primary: #FF2D6F` (rosa vivo) | `#1A1A1A` | La oferta y la acción |
| Servicios/Productos | `--color-marigold: #FFB300` | `#1A1A1A` | Catálogo, bulk del scroll |
| Galería | `--color-lime: #A8E600` | `#1A1A1A` | Prueba visual |
| Contacto/Ubicación | `--color-accent: #25D366` | `#0A3D14` | Cierre y respuesta |
| Footer | `--color-violet: #7C3AED` | `#FFFFFF` | Cierre de marca |

Los cinco pares texto/fondo cumplen AA (el más flojo, violeta sobre blanco, queda verificado en la fase de checks).

**Tipografía:** display `Space Grotesk` (peso alto, tracking negativo); cuerpo `DM Sans` 16px/1.6, `--measure: 65ch`. Cargadas con `display=swap` y fallback al sistema: nada bloquea el primer pintado.

**Interacción física:** todo botón/loseta descansa en sombra; en `:active` hace `translate(4px, 4px)` y su sombra colapsa a `4px 4px 0 0`. El press se siente. `:focus-visible` → outline `3px solid #1A1A1A` + offset `2px`.

---

## 2. Estrategia responsive (el núcleo del pedido)

Base = 360px. Los breakpoints añaden, nunca quitan.

| Rango | Clase | Qué cambia estructuralmente |
|-------|-------|------------------------------|
| `< 640px` | Mobile | Nav colapsa a hamburguesa. Hero en 1 columna, CTA a ancho completo. Servicios 1 columna. Galería 2 columnas. Contacto apilado. Footer apilado. Gutter `1rem`. Touch targets ≥ 44px. |
| `640–1024px` | Tablet | Nav horizontal aparece. Servicios 2 columnas. Galería 3 columnas. Contacto 2 columnas (info + form). Header CTA se vuelve visible sin hamburguesa. Gutter `2rem`. |
| `> 1024px` | Desktop | Servicios 3 columnas. Galería 4 columnas. Container centrado con `--container-max: 1200px`. Hero más alto, headline más grande (`clamp`). Footer multicolumna. CTA del hero deja de ser ancho completo (ancho de contenido). |

**Reglas duras responsive:**
- Todo el espaciado de sección usa `--space-section: clamp(3rem, 8vw, 5rem)`: un ritmo, tres escalas.
- Ningún texto fija `px` salvo la base 16px; tamaños en `clamp()`.
- Imágenes: `max-width: 100%; height: auto`, `loading="lazy"`, `decoding="async"`, `alt` descriptivo.
- El botón WhatsApp flotante respeta `env(safe-area-inset-bottom)` para no quedar bajo la barra del móvil.
- Nada desborda horizontalmente: auditoría explícita de overflow en 360px.
- `@media (prefers-reduced-motion: reduce)` elimina pulse, transiciones y la revelación escalonada.

---

## 3. Secciones y componentes

Cada bloque es una loseta de color con borde y sombra; la composición es **desigual** (no grilla uniforme): el hero pesa más, servicios son grilla regular, galería es retícula, contacto es asimétrico.

| # | Sección | Componentes | Contenido (real, del informe) |
|---|---------|-------------|-------------------------------|
| 1 | **Header** sticky | logo/nombre, nav (Inicio, Servicios, Galería, Contacto), CTA WhatsApp | Robellco SURL · MIPYME registrada MEP |
| 2 | **Hero** | headline, subheadline, CTA, etiqueta de cobertura | "Productos de belleza y cuidado capilar en Holguín" / "Tintes, keratina, shampoo, desodorantes, peróxido en crema y más. Entrega a domicilio en todo el municipio." / "Escríbenos por WhatsApp" |
| 3 | **Servicios** | grilla de cards con icono SVG + título + 1–2 líneas | Tintes, Keratina, Shampoo, Desodorantes, Peróxido en crema, Cuidado capilar general (4–6, sin inventar) |
| 4 | **Galería** | grilla lazy + lightbox | Placeholders con `TODO(alpha)`: fotos reales |
| 5 | **Sobre nosotros** | bloque breve + 3 diferenciadores | Producción y distribución propia · MIPYME registrada en MEP · Entrega a domicilio en todo Holguín |
| 6 | **Contacto / Ubicación** | WhatsApp destacado, formulario (mailto/Formspree), mapa embebido, horario | WhatsApp +53 5 4800850 · Holguín, Cuba · Horario **"Pendiente de confirmar"** |
| 7 | **Footer** | redes (**pendiente**), copyright, aviso de privacidad | © 2026 Robellco SURL |
| 8 | **WhatsApp flotante** | fixed bottom-right, texto + icono, pulse sutil | `wa.me/5354800850` |

**Campos sin dato no se inventan.** Horario, email, redes y Facebook/Instagram/Telegram se renderizan como "Pendiente de confirmar con el cliente" o se omiten, jamás con texto plausible.

---

## 4. Plan de trabajo por fases de commit

Trabajo en rama de feature (`feature/lp-robellco-surl`), cortado en unidades revisables de ~400 líneas. Cada fase cierra con su verificación.

### Fase 0 — Cimientos (T1–T3)
Carpetas, `tokens.css` revisado, `base.css` (reset, tipografía, container, utilidades, focus, reduced-motion), `main.css`. Sin build, sin render aún.
*Verificación:* navegar un HTML mínimo en `python -m http.server`, ver variables aplicadas y foco visible.

### Fase 1 — Header + Hero (T4–T6)
Markup semántico del header y hero, estilos de ambos, menú móvil funcional (`menu.js`). Primer render con dirección visual clara.
*Verificación:* `impeccable first-viewport` en 360px y 1440px; comprobar CTA visible sin scroll y press funcional.

### Fase 2 — Servicios + Galería (T7–T9)
Grilla de cards con iconos, galería lazy + lightbox con teclado y swipe.
*Verificación:* lightbox con Esc/←/→ y foco atrapado; imágenes sin `alt` = fallo.

### Fase 3 — Sobre nosotros + Contacto + Footer + WhatsApp flotante (T10–T13)
Mapa embebido con enlace fallback, formulario con validación inline y envío `mailto`, footer, botón flotante con safe-area.
*Verificación:* formulario valida y arma el correo correcto; enlace `wa.me` verificado en móvil real.

### Fase 4 — Datos, SEO y accesibilidad (T8, T14, T15)
`negocio.json` consumido por el render, OG + JSON-LD `LocalBusiness` + favicon, y el barrido de accesibilidad: contraste AA, focus, labels, `aria`, reduced-motion, touch targets.
*Verificación:* Lighthouse Accessibility > 90; contraste calculado por par; navegación completa por teclado.

### Fase 5 — Deploy y cierre (T16)
Copia a `docs/`, push, Pages desde `main /docs`, prueba en móvil real, `PENDIENTES-ALPHA.md` con todos los `TODO(alpha)`, revisión final de impeccable (detector + finish review).
*Verificación:* URL pública cargando; WhatsApp real abriendo chat con mensaje prellenado.

---

## 5. Verificación (obligatoria, no opcional)

| Check | Herramienta | Criterio |
|-------|-------------|----------|
| Responsive | Navegador + inspección 360/768/1440 | Cero overflow horizontal; layout correcto en los tres |
| Accesibilidad | Lighthouse + cálculo manual de contraste | A11y > 90; todos los pares texto/fondo ≥ 4.5:1 |
| Teclado | Recorrido manual con Tab/Enter/Esc | Lightbox y menú con foco atrapado y retorno al disparador |
| Touch | Medición en móvil | Targets ≥ 44px |
| Motion | `prefers-reduced-motion` emulado | Sin pulse ni transición cuando el usuario lo pide |
| Semántica | Revisión de marcado | Landmarks, un solo `h1`, jerarquía correcta |
| SEO | Estructura de `<head>` | title, description, viewport, OG, JSON-LD LocalBusiness válido |
| Slop | `impeccable detect` | Hallazgos mecánicos corregidos |
| Código limpio | Revisión | Comentado, sin código muerto, sin `alert()` |

---

## 6. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| Sin fotos reales | La galería se ve vacía | Placeholders con `TODO(alpha)` marcados + texto que explica que son ilustración |
| Horario/redes sin dato | Sección incompleta | "Pendiente de confirmar" visible, nunca inventado |
| Repo/visibilidad de Pages sin confirmar | No se puede deployar | Confirmar antes de la Fase 5 |
| Fuentes externas en Cuba | Conexión variable | `display=swap` + fallback al sistema; nunca bloquea el render |
| Divergencia `docs/` ↔ raíz | Deploy de código viejo | Un solo comando documentado de copia |

---

## 7. Definition of Done

- [ ] MVP completo, visible y navegable en 360px
- [ ] Datos reales del informe; nada inventado; pendientes marcados
- [ ] Enlace WhatsApp verificado desde móvil real
- [ ] Responsive verificado en 360 / 768 / 1440
- [ ] Accesibilidad: contraste AA, focus visible, labels, teclado, reduced-motion
- [ ] OG + JSON-LD + favicon presentes
- [ ] `PENDIENTES-ALPHA.md` con cada `TODO(alpha)` del código
- [ ] `README.md` con instrucciones de deploy y pasos para CNAME
- [ ] Revisión final de impeccable (detector + finish review) sin hallazgos materiales
- [ ] URL pública de GitHub Pages funcionando
- [ ] Documentación de diseño: `DESIGN.md` + `.impeccable/design.json`

---

## 8. Decisiones abiertas (necesitan respuesta del usuario)

1. **Repo y visibilidad de GitHub Pages**: nombre exacto bajo `JanterInsight` y si será público (requisito para Pages en plan gratuito).
2. **Envío del formulario**: `mailto:` puro (más simple, sin backend) o Formspree/Formsubmit (requiere cuenta externa).
3. **Sobre la dirección visual**: Neubrutalist Beauty quedó elegida por elección del usuario; cualquier ajuste de paleta debe hacerse ahora, antes de construir.

---

## 9. Qué falta para arrancar la implementación

Aprobado este plan: se construye Fase 0 → 5 en orden, con commit y verificación por fase. El borrador de `css/tokens.css` ya existe y se incorpora como punto de partida de la Fase 0.