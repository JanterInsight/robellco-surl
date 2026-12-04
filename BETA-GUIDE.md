# BETA-GUIDE: Robellco SURL

> Guía para que un agente de IA construya la beta de este negocio usando **impeccable**
> Lee primero `SPEC.md` en esta misma carpeta. Esta guía indica CÓMO construirla con el flujo de diseño de `impeccable`.

---

## 🎯 Mentalidad Beta (no Alpha)

**Objetivo**: demo impresionante, funcional y rápida de enviar. **NO** la versión final.

- ✅ Construir: lo imprescindible para vender (ver MVP abajo)
- ⏸️ Dejar preparado pero NO implementado: todo lo de la "Fase Alpha" abajo
- 📌 Todo lo que se deje para alpha debe tener un `<!-- TODO(alpha): ... -->` en código y/o una nota en `PENDIENTES-ALPHA.md`

---

## 🔄 Flujo de trabajo con impeccable

`impeccable` es la skill de **diseño/UI/UX** para frontend. Se usa **durante la implementación** para cada componente/sección, no como fase previa separada.

### Cómo invocar impeccable

En cada paso del MVP que involucre UI/UX (tokens, header, hero, cards, footer, etc.):

```
# En la conversación, antes/durante de codear ese componente:
# "Usa impeccable para definir/revisar [componente]"

# impeccable hará:
# 1. Revisar jerarquía visual, espaciado, tipografía
# 2. Proponer/iterar design tokens coherentes con el rubro
# 3. Pulir micro-interacciones (hover, focus, transiciones)
# 4. Auditoría final de accesibilidad y responsive
```

**No** usar `impeccable` para reinventar la arquitectura: el stack ya está fijado (vanilla + GitHub Pages).

---

## 📦 MVP Beta (construir YA)

Orden sugerido de trabajo (invocar `impeccable` en cada paso visual):

1. **Setup estructura** — carpetas `css/`, `js/`, `assets/`, `data/`, HTML base semántico
2. **Design tokens** (`css/tokens.css`) — colores, tipografía, spacing, radios, sombras. **Invoca `impeccable`** para definir el sistema base coherente con belleza capilar (rosas/violetas + verde WhatsApp)
3. **Layout base** (`css/base.css`) — reset moderno, container, tipografía, utilidades
4. **Header + Nav** — sticky, menú hamburguesa funcional, CTA WhatsApp. **`impeccable`** para jerarquía y estados
5. **Hero** — headline del SPEC, CTA, imagen/ilustración atractiva del rubro. **`impeccable`** para composición y density
6. **Servicios/Productos** — grid de cards con iconos SVG (usar iconos del set definido en tokens). **`impeccable`** para grid, cards, feedback visual
7. **Galería** — grid lazy + lightbox JS vanilla. **`impeccable`** para lightbox UX y responsive
8. **Sobre nosotros / Diferenciadores** — solo con datos reales del informe. **`impeccable`** para tipografía y spacing
9. **Contacto + Ubicación** — WhatsApp destacado, formulario (mailto/Formspree), mapa, horario. **`impeccable`** para form UX y validación visual
10. **Footer** — redes, copyright, aviso privacidad. **`impeccable`** para cierre visual
11. **Botón WhatsApp flotante** — fijo `wa.me/5354800850`, accesible. **`impeccable`** para sticky behavior y contraste
12. **SEO/OG + JSON-LD + favicon** — técnico, sin UI
13. **Responsive + accesibilidad + polish** — **revisión final con `impeccable`** (checklist completo)
14. **Deploy en GitHub Pages** y prueba en móvil real (WhatsApp real)

---

## 🎨 Uso de impeccable por componente

| Componente | Qué pide a impeccable |
|------------|----------------------|
| **Tokens** | Paleta belleza capilar (rosa/violeta primario, verde WhatsApp acento), escala tipográfica (Inter/Poppins), spacing 4/8px, radios, sombras |
| **Header/Nav** | Sticky behavior, hamburger states (abierto/cerrado/focus), CTA WhatsApp prominencia, logo/name jerarquía |
| **Hero** | Headline/subheadline/CTA balance, imagen/ilustración integración, density móvil vs desktop |
| **Cards Servicios** | Grid responsive (1/2/3 cols), icono+título+desc alignment, hover/focus states, icon style consistencia |
| **Galería/Lightbox** | Thumbnail grid, modal transitions, keyboard nav (Esc), swipe móvil, `prefers-reduced-motion` |
| **Formulario** | Label/input alignment, validación inline (no alert), success/error states, submit loading |
| **WhatsApp Button** | Fixed positioning, safe-area inset, pulse/hover sutil, contraste AA, texto + icono |
| **Footer** | Info density, copyright/redes/aviso grouping, responsive stack |
| **Revisión final** | Lighthouse >90/90, contraste AA, focus visible, touch targets 44px, reduced motion |

---

## 🛠️ Stack Técnico: Vanilla + GitHub Pages

**Regla dura: prohibido usar frameworks** (React, Vue, Astro, Tailwind CLI, etc.). Solo HTML5, CSS3 y JavaScript (ES6+) puro. Sin `package.json` obligatorio, sin npm/build steps.

### Estructura de carpetas (coincide con SPEC.md)

```
robellco-surl/
├── index.html
├── css/
│   ├── tokens.css        # variables: colores, tipografía, espaciado (definidos con impeccable)
│   ├── base.css          # reset, tipografía base, utilidades
│   ├── components.css    # header, hero, cards, footer, whatsapp-btn
│   ├── sections.css      # estilos específicos de cada sección
│   └── main.css          # @import de los anteriores
├── js/
│   ├── main.js           # init y orquestación (type="module")
│   └── components/
│       ├── menu.js       # menú hamburguesa
│       ├── gallery.js    # lightbox
│       ├── form.js       # validación + envío mailto
│       └── whatsapp.js   # construcción de enlaces wa.me
├── assets/
│   ├── images/           # fotos optimizadas (JPG/WebP/AVIF)
│   └── icons/            # SVG inline o archivos
├── data/
│   └── negocio.json      # datos del negocio (preparado para futuro CMS)
├── robots.txt
└── 404.html              # opcional, GitHub Pages
```

### GitHub Pages
- **Opción A (recomendada)**: rama `main` + carpeta `/docs` como fuente (Settings → Pages → Deploy from branch → `main /docs`)
- **Opción B**: rama `gh-pages` via GitHub Actions (workflow YML)
- Verificar carga en `https://{usuario}.github.io/{repo}/`
- `<base>` bien configurado si subcarpeta (paths `./` o absolutos desde root)

---

## ⏸️ Fase Alpha (dejar PREPARADO, no construir)

| Capacidad | Cómo dejarlo preparado en la beta |
|-----------|-----------------------------------|
| **CMS / edición de contenido** | Todo el contenido sale de `data/negocio.json` (o `data-*` attributes) |
| **Blog / noticias** | Rutas HTML preparadas (`noticias.html` vacía o redirect) |
| **Panel de administración** | Separar datos de presentación; nada hardcodeado crítico |
| **Multi-idioma (i18n)** | Textos en objetos/JSON, no hardcodeados en JS |
| **Reservas / citas** | `<!-- TODO(alpha): integrar calendario de reservas -->` |
| **Pagos / e-commerce** | Cards de productos con estructura precio/clara para carrito |
| **SEO avanzado / analytics** | Semántica correcta; `<!-- TODO(alpha): Google Analytics -->` en `<head>` |
| **Testimonios reales** | `<!-- TODO(alpha): añadir reseñas verificadas -->` |
| **Fotos reales del negocio** | Placeholders con `<!-- TODO(alpha): reemplazar por fotos reales -->` |
| **Dominio propio** | Documentar pasos `CNAME` en README |
| **Rendimiento extremo** | Lazy/async ya aplicados desde el inicio |

**Cada `TODO(alpha)` → recoger en `PENDIENTES-ALPHA.md`**

---

## ✅ Definition of Done (Beta)

- [ ] MVP completo, visible y navegable en móvil
- [ ] Datos reales del informe (nada inventado)
- [ ] Link WhatsApp verificado desde móvil real
- [ ] URL pública de GitHub Pages funcionando
- [ ] `PENDIENTES-ALPHA.md` escrito con los `TODO(alpha)` del código
- [ ] Listo para enviar el link al cliente como demo
- [ ] **`impeccable` invocado en cada paso visual** (tokens, header, hero, cards, galería, formulario, footer, WhatsApp, revisión final)

---

## 🔗 Referencias

- `SPEC.md` en esta carpeta = qué construir (contenido y requisitos)
- Esta guía = cómo construirlo (orden, mentalidad beta→alpha, uso de `impeccable`)
- Skill `impeccable` para diseño/UI/pulido en cada componente
- `gentle-ui-design` references (composición, feedback, interfaces adaptativas) como guía de calidad UX

---

## ⚡ Comandos rápidos (mental model)

```bash
# Para cada componente visual, el patrón es:
# 1. Codear estructura HTML + CSS base
# 2. Invocar: "Usa impeccable para revisar/mejorar [componente]"
# 3. Aplicar feedback de impeccable (tokens, spacing, states, accesibilidad)
# 4. Continuar al siguiente componente

# Ejemplos:
# "Usa impeccable para definir los design tokens (css/tokens.css) - rubro belleza capilar"
# "Usa impeccable para revisar el header/nav sticky y hamburger states"
# "Usa impeccable para pulir las cards de servicios: grid, hover, focus, iconos"
# "Usa impeccable para revisión final: responsive, accesibilidad, Lighthouse >90"
```

---

## 📋 Checklist de invocación impeccable (marcar al hacer)

- [ ] **Tokens** — `css/tokens.css` definido y validado
- [ ] **Header/Nav** — sticky, hamburger, CTA revisados
- [ ] **Hero** — composición, density, CTA revisados
- [ ] **Servicios/Cards** — grid, states, iconos revisados
- [ ] **Galería/Lightbox** — UX modal, keyboard, reduced-motion revisados
- [ ] **Formulario** — validación inline, states, accesibilidad revisados
- [ ] **Footer** — densidad, grouping, responsive revisados
- [ ] **WhatsApp Button** — posicionamiento, contraste, safe-area revisados
- [ ] **Revisión final** — Lighthouse, contraste AA, focus, touch targets, reduced motion