# Robellco SURL — Landing Page Beta

> Página web de demostración para **Robellco SURL** (MIPYME holguinera de productos de belleza y cuidado capilar). Construida como beta funcional para cerrar la venta del servicio web completo.

**Estado**: Beta lista para mostrar al cliente. Deploy en GitHub Pages.

---

## Stack

- **HTML5 + CSS3 + JavaScript (ES6+)** — vanilla, **sin frameworks, sin build, sin `package.json`**.
- **GitHub Pages** → carpeta `/docs` servida desde rama `main` (Settings → Pages → Deploy from branch → `main /docs`).
- **Mobile-first** real (360 px base), responsive en 3 breakpoints: `< 640 px`, `640–1024 px`, `> 1024 px`.
- **Accesibilidad AA**: contraste ≥ 4.5:1, foco visible, navegación por teclado, `prefers-reduced-motion`, touch targets ≥ 44 px.
- **Lighthouse objetivo**: Performance > 90, Accessibility > 90.

---

## Estructura

```
robellco-surl/
├── index.html           # única página (semántica + SEO + JSON-LD + OG)
├── 404.html             # página de error, mismo mundo visual
├── robots.txt
├── README.md
├── css/
│   ├── tokens.css       # variables: color, tipografía, spacing, borde, sombra, motion
│   ├── base.css         # reset, tipografía, container, utilidades, foco, reduced-motion
│   ├── components.css   # header, hero, cards, botones, footer, whatsapp-float, form, lightbox
│   ├── sections.css     # composición por sección + breakpoints
│   └── main.css         # @import en orden de cascada
├── js/
│   ├── main.js          # orquestación (type=module)
│   └── components/
│       ├── menu.js      # hamburguesa < 640 px (aria, focus trap, Esc, click fuera)
│       ├── gallery.js   # lightbox (Esc, flechas, swipe, focus trap, lazy)
│       ├── form.js      # validación nativa inline, mailto:, reglas puras exportadas
│       └── whatsapp.js  # enlaces wa.me/5354800850 con mensaje contextual
├── data/
│   └── negocio.json     # fuente única de contenido (preparado para CMS Alpha)
├── assets/
│   ├── images/          # placeholders SVG (TODO(alpha): fotos reales)
│   └── icons/           # favicon.svg + apple-touch-icon.svg
├── docs/                # COPIA para GitHub Pages (generada en deploy)
└── tests/
    └── form-mailto.test.mjs  # test unitario que importa reglas REALES
```

---

## Verificación local

```bash
# Servir estático (Python 3)
python -m http.server 8791 --bind 127.0.0.1
# Abrir http://127.0.0.1:8791/index.html

# Test unitario del formulario (Node)
node tests/form-mailto.test.mjs
```

---

## Dirección visual (Neubrutalist Beauty)

Elegida con **impeccable** (`concept-seed`): bloques de color sólido sobre off-white, bordes negros 4 px, sombras offset 8 px sin blur, press físico (se hunde 4 px), esquinas vivas.

| Sección | Color | Texto |
|---------|-------|-------|
| Hero + CTA principal | Rosa vivo `#FF2D6F` | `#1A1A1A` |
| Servicios | Naranja ámbar `#FFB300` | `#1A1A1A` |
| Galería | Lima `#A8E600` | `#1A1A1A` |
| Contacto | Verde WhatsApp `#25D366` | `#0A3D14` |
| Footer | Violeta `#7C3AED` | `#FFFFFF` |

- Tipografía: **Space Grotesk** (display) + **DM Sans** (cuerpo 16 px / 1.6).
- Spacing: escala 4/8 px (`clamp` fluido).
- Todo interactivo: press = `translate(4px,4px)` + sombra colapsada; hover = micro-levantamiento.

---

## Datos del negocio (sólo lo real, nada inventado)

| Campo | Valor |
|-------|-------|
| Nombre | Robellco SURL |
| Tipo | MIPYME registrada en MEP |
| Rubro | Fabricación de jabones, detergentes, preparados de limpieza y artículos de belleza |
| Especialidad | Productos de belleza y cuidado capilar |
| Teléfono/WhatsApp | +53 5 4800850 (`wa.me/5354800850`) |
| Email | **Pendiente** |
| Horario | **Pendiente** |
| Redes | **Pendientes** |
| Cobertura | Holguín, Cuba (municipio completo) |
| Diferenciadores | Producción propia · MIPYME registrada · Entrega a domicilio |

**Regla**: todo campo sin dato del informe se marca "Pendiente de confirmar" y **nunca se inventa**.

---

## Despliegue en GitHub Pages

1. Repositorio en GitHub (p. ej. `JanterInsight/robellco-surl`).
2. Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main` / **`/docs`**.
3. Push a `main` con la carpeta `docs/` poblada.
4. URL pública: `https://<usuario>.github.io/<repo>/`
5. Probar en móvil real: WhatsApp abre chat con mensaje prellenado.

**Opción B** (alternativa): rama `gh-pages` generada por GitHub Actions (requiere workflow YAML).

---

## Dominio propio (Alpha)

1. Añadir `CNAME` con el dominio (p. ej. `robellco.com`) en `docs/`.
2. DNS: `CNAME` → `<usuario>.github.io` o `A`/`AAAA` a IPs de GitHub Pages.
3. Settings → Pages → Custom domain → guardar → "Enforce HTTPS".

---

## Próximos pasos (Alpha)

Ver `PENDIENTES-ALPHA.md` para la lista completa de `<!-- TODO(alpha): ... -->` en el código.

---

## Licencia / Uso

Demo privada para demostración al cliente. Sin garantía.