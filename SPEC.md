# SPEC: Robellco SURL

> Especificación para página web beta de demostración
> Generado: 2026-12-03 | Informe fuente: informe_3.json | Skill: crear-spec

---

## 📋 Información General

| Campo | Valor |
|-------|-------|
| **Negocio** | Robellco SURL |
| **Persona a cargo** | no identificado |
| **Tipo** | Página web beta (demostración vanilla) |
| **Objetivo** | Demo funcional para mostrar al cliente y cerrar venta |
| **Público objetivo** | Clientes del negocio (consumidores finales) |
| **Stack** | HTML5 + CSS3 + JavaScript vanilla (sin frameworks, sin build) |
| **Despliegue** | GitHub Pages |
| **URL esperada** | https://{jantercaza}.github.io/{repo}/ |

---

## 🏢 Datos del Negocio (fuente: informe)

| Campo | Detalle |
|-------|---------|
| **Persona a cargo** | no identificado |
| **Teléfono / WhatsApp** | +53 5 4800850 (WhatsApp/llamadas) — wa.me/5354800850 |
| **Email** | no identificado |
| **Facebook** | no identificado |
| **Instagram** | no identificado |
| **Telegram** | no identificado |
| **Servicios** | Producción y distribución de productos de belleza y preparados de limpieza especializados en cabello: tintes, keratina, shampoo, desodorantes, peróxido en crema, y todo lo relacionado con cuidado capilar. Servicio a domicilio disponible. |
| **Dirección** | Holguín, Cuba (cobertura: municipio Holguín completo) |
| **Horario** | no identificado |
| **Redes confirmadas** | no identificado |
| **Observaciones** | MIPYME privada registrada en MEP (Fabricación de jabones y detergentes, preparados de limpieza y artículos de belleza). Teléfono/WhatsApp confirmado: +53 5 4800850. Sin página web propia verificada. Información suficiente para web beta: catálogo de productos capilares, servicio a domicilio, zona de cobertura definida. |

> Los campos con valor `no identificado` deben marcarse como "Pendiente de confirmar con el cliente" y NO inventarse.

---

## 🎨 Especificación de Diseño y UX

### Paleta de colores sugerida
- **Primario**: color asociado al rubro del negocio (definir en `css/tokens.css` como `--color-primary`) — sugerido: tonos rosas/violetas para belleza capilar
- **Secundario**: neutro profesional (`--color-secondary`)
- **Acento**: color de CTA alto contraste, normalmente verde WhatsApp (`--color-accent`: #25D366)
- **Fondo / superficies**: `--color-bg`, `--color-surface`
- **Texto**: `--color-text`, `--color-text-muted`
- Definir también escala tipográfica y espaciados (4/8px) en tokens.

### Tipografía
- **Títulos**: sans-serif del sistema o Google Font (Inter / Poppins / Montserrat), sin bloquear render
- **Cuerpo**: 16px base, line-height 1.6, max-width ~65ch
- **Jerarquía clara**: H1 → H2 → H3 → párrafo

### Componentes UI requeridos
- [ ] **Header/Nav** sticky: logo/name, menú (Inicio, Servicios, Galería, Contacto), CTA WhatsApp
- [ ] **Hero**: headline, subheadline, CTA principal, imagen/ilustción de fondo
- [ ] **Servicios**: grid/lista con icono, título y 1–2 líneas de descripción c/u
- [ ] **Sobre nosotros**: breve, valores, diferenciadores (si hay info)
- [ ] **Galería**: fotos de trabajos/productos (mencionar origen en observaciones)
- [ ] **Testimonios**: solo si el informe/redes aportan reseñas reales; si no, omitir
- [ ] **Contacto/Ubicación**: mapa embebido de Google Maps, WhatsApp, horario
- [ ] **Footer**: redes sociales, copyright, aviso de privacidad
- [ ] **Botón WhatsApp flotante (sticky)**

### Responsive breakpoints
- Mobile: < 640px (mobile-first)
- Tablet: 640px–1024px
- Desktop: > 1024px

---

## ⚡ Funcionalidades Obligatorias (vanilla)

### 1. Botón WhatsApp flotante (sticky)
- Visible siempre (mobile y desktop), fixed bottom-right
- Enlace: `https://wa.me/5354800850`
- Icono SVG + texto "Escríbenos por WhatsApp"
- Ocultar/compactar al llegar al footer si interfiere

### 2. Formulario de contacto (sin backend)
- Campos: nombre, teléfono, mensaje (email opcional)
- Envío vía `mailto:` con `subject` y `body` prellenados, **o** Formspree/Formsubmit (servicio externo gratuito)
- Validación en cliente (JS nativo, `checkValidity()` o regex)
- Mensaje de éxito/error amigable
- No usar `alert()`; feedback inline

### 3. Mapa de ubicación
- `<iframe>` de Google Maps embed con la dirección del negocio
- Fallback: enlace "Ver en Google Maps" si el embed falla

### 4. Galería
- Grid responsive con `<img loading="lazy" decoding="async">`
- Lightbox simple en JS vanilla (modal con la imagen ampliada, cierre con Esc)
- `alt` descriptivo en cada imagen

### 5. Navegación móvil
- Menú hamburguesa funcional en < 640px (JS vanilla + CSS)
- Cerrar al hacer click en enlace o fuera del menú

### 6. SEO y metadatos
- `<title>`, `meta description`, `meta viewport`
- Open Graph: `og:title`, `og:description`, `og:image`
- JSON-LD `LocalBusiness` con nombre, dirección, teléfono y horario
- `favicon.svg` o PNG

### 7. Performance
- Cero dependancias externas obligatorias (fuentes con `display=swap` fallback al sistema)
- CSS/JS sin minificar necesario (es vanilla), pero código limpio y comentado
- Lighthouse objetivo: Performance > 90, Accessibility > 90

### 8. Accesibilidad
- Contraste AA (4.5:1 texto normal)
- Labels en inputs, foco visible (`:focus-visible`), navegación por teclado
- `aria-label` en icon buttons (menú, cerrar modal)

---

## 📝 Contenido Específico del Negocio

### Copy sugerido (adaptar al rubro usando "español cubano natural")

**Hero**:
- Headline: "Productos de belleza y cuidado capilar en Holguín"
- Subheadline: "Tintes, keratina, shampoo, desodorantes, peróxido en crema y más. Entrega a domicilio en todo el municipio."
- CTA: "Escríbenos por WhatsApp"

**Servicios** (de `servicios` del informe):
- 4–6 ítems, cada uno con título corto + descripción de 1–2 líneas
- Mantener terminología del negocio; no inventar servicios
- Sugeridos: Tintes, Keratina, Shampoo, Desodorantes, Peróxido en crema, Cuidado capilar general

**Ubicación**:
- Dirección completa: Holguín, Cuba (cobertura: municipio Holguín completo)
- Horario visible destacado (pendiente de confirmar)
- Formas de contacto: WhatsApp +53 5 4800850

**Prueba social / Confianza** (solo con datos reales del informe):
- "MIPYME privada registrada en MEP"
- "Entrega a domicilio en todo Holguín"
- "Producción y distribución propia"

---

## 🛠️ Stack Técnico: Vanilla + GitHub Pages

**Regla dura: prohibido usar frameworks** (React, Vue, Astro, Tailwind CLI, etc.). Solo HTML5, CSS3 y JavaScript (ES6+) puro. Sin `package.json` obligatorio, sin npm/build steps.

### Estructura de carpetas
```
robellco-surl/
├── index.html
├── CSS / JS / assets:
│   ├── css/
│   │   ├── tokens.css        # variables: colores, tipografía, espaciado
│   │   ├── base.css          # reset, tipografía base, utilidades
│   │   ├── components.css    # header, hero, cards, footer, whatsapp-btn
│   │   ├── sections.css      # estilos específicos de cada sección
│   │   └── main.css          # importa los anteriores (@import)
│   ├── js/
│   │   ├── main.js           # init y orquestación (type="module")
│   │   └── components/
│   │       ├── menu.js       # menú hamburguesa
│   │       ├── gallery.js    # lightbox
│   │       ├── form.js       # validación + envío mailto
│   │       └── whatsapp.js   # construcción de enlaces wa.me
│   ├── assets/
│   │   ├── images/           # fotos optimizadas (JPG/WebP/AVIF)
│   │   └── icons/            # SVG inline o archivos
│   ├── data/
│   │   └── negocio.json      # datos del negocio (preparado para futuro CMS)
│   ├── robots.txt
│   └── 404.html              # opcional, GitHub Pages
```

### GitHub Pages
- Repositorio nuevo en GitHub para este negocio (o monorepo con carpetas — decidir según operativa)
- **Opción A (recomendada para proyecto privado simple)**: rama `main` con la carpeta `/docs` como fuente en Settings → Pages → *Deploy from a branch* → `main /docs`
- **Opción B**: rama `gh-pages` generada por GitHub Actions (requiere workflow YML)
- Verificar que la web cargue con `https://{usuario}.github.io/{repo}/`
- Incluir `<base>` bien configurado si el repo queda en subcarpeta (paths relativos `./` o absolutos desde root)

---

## ✅ Checklist de Entrega (agente constructor)

- [ ] `index.html` completo con todas las secciones
- [ ] `css/tokens.css` con variables (colores, tipografía, spacing)
- [ ] Todos los componentes CSS creados y organizados
- [ ] JS vanilla modular (menú, galería, formulario, WhatsApp)
- [ ] Datos del negocio en `data/negocio.json` y renderizados
- [ ] Imágenes optimizadas en `assets/images/` con `alt` y lazy loading
- [ ] Formulario funcional (mailto/Formspree) con validación
- [ ] Botón WhatsApp con link `wa.me/5354800850` funcionando
- [ ] Mapa embebido con dirección real
- [ ] Meta tags OG + JSON-LD LocalBusiness
- [ ] Responsive verificado (360px, 768px, 1440px)
- [ ] Accesibilidad básica (contraste, focus, labels)
- [ ] Desplegado en GitHub Pages y URL pública verificada
- [ ] Probado WhatsApp desde móvil real

---

## 🔗 Referencias del Proyecto Zondeo

- **Planes y precios**: `W:\00Proyects\Bussiness\Zondeo\Documentacion\precios.md`
- **Portfolio propio**: `W:\00Proyects\Bussiness\Zondeo\Documentacion\links-mis-paginas-web.md`
- **Skills relacionadas**: `conseguir-clientes`, `redactar-informe`, `redactar-primer-mensaje`, `redactar-mensaje-precios`

*Generado por skill `crear-spec` v2.0.0 — 2026-12-03*