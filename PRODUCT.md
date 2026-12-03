# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

static HTML/CSS/JS (no build, no package.json, vanilla ES6+). Deploy: GitHub Pages (carpeta `/docs` en rama `main`).

## Users

- **Primarios**: clientes finales en Holguín, Cuba (municipio completo) que buscan productos de belleza y cuidado capilar (tintes, keratina, shampoo, desodorantes, peróxido en crema) con entrega a domicilio.
- **Secundario**: el propio negocio (Robellco SURL) como vitrina para cerrar ventas y mostrar catálogo.

## Product Purpose

Página web beta de demostración ("demo funcional") para mostrar al cliente y cerrar la venta del servicio web completo. Debe verse profesional, cargar rápido, funcionar en móvil (mobile-first) y demostrar: catálogo de productos, servicio a domicilio, zona de cobertura, contacto directo por WhatsApp.

**Éxito**: el cliente ve la beta, queda impresionado, y firma el contrato para la versión Alpha/completa.

## Positioning

Única web demo vanilla (sin frameworks, sin build) lista en GitHub Pages en minutos, con datos reales del negocio (MEP registrado, WhatsApp verificado, cobertura municipal definida) y diseño coherente con rubro belleza capilar — no una plantilla genérica.

## Operating Context

- Visita desde móvil (principal) y desktop.
- Contexto: usuario ve la web, navega catálogo, hace click en WhatsApp, pide productos.
- Entorno: Cuba, conexión variable → performance crítico (Lighthouse >90).
- Ritual: deploy en GitHub Pages → compartir link → probar en móvil real → enviar a cliente.

## Capabilities and Constraints

**Confirmadas (MVP Beta)**:
- Hero con headline, subheadline, CTA WhatsApp
- Servicios/Productos: grid 4–6 cards (icono + título + descripción)
- Galería: grid responsive + lightbox vanilla (lazy loading)
- Contacto/Ubicación: mapa Google Maps embed, WhatsApp, horario (pendiente), formulario mailto/Formspree
- Sobre nosotros: breve, valores, diferenciadores (MIPYME registrada MEP, producción propia, entrega domicilio)
- Footer: redes (pendientes), copyright, aviso privacidad
- Botón WhatsApp flotante (sticky, wa.me/5354800850)
- SEO/OG + JSON-LD LocalBusiness + favicon
- Responsive: mobile (<640px), tablet (640–1024px), desktop (>1024px)
- Accesibilidad: contraste AA, focus visible, labels, navegación teclado

**Explicitamente NO en Beta (Fase Alpha)**:
- CMS / edición de contenido (datos en `data/negocio.json` listo para ello)
- Blog / noticias
- Panel administración
- Multi-idioma (i18n)
- Reservas / citas
- Pagos / e-commerce
- Analytics avanzado
- Testimonios reales (sin datos reales)
- Fotos reales del negocio (placeholders con TODO(alpha))
- Dominio propio (documentar CNAME en README)
- Rendimiento extremo (lazy/async ya aplicados)

**Restricciones duras**:
- **Prohibido frameworks** (React, Vue, Astro, Tailwind CLI, etc.)
- Solo HTML5, CSS3, JavaScript (ES6+) puro
- Sin `package.json` obligatorio, sin npm/build steps
- Mobile-first, responsive
- GitHub Pages (carpeta `/docs` en `main`)

## Brand Commitments

- **Nombre**: Robellco SURL (MIPYME privada registrada en MEP)
- **Rubro**: Fabricación de jabones y detergentes, preparados de limpieza y artículos de belleza — especializados en cabello
- **Teléfono/WhatsApp confirmado**: +53 5 4800850 → `wa.me/5354800850`
- **Dirección/Cobertura**: Holguín, Cuba (municipio Holguín completo)
- **Horario**: pendiente de confirmar con cliente → marcar "Pendiente de confirmar"
- **Redes sociales**: no identificadas → marcar "Pendiente de confirmar"
- **Email**: no identificado → marcar "Pendiente de confirmar"
- **Tono**: español cubano natural, cercano, profesional
- **Visual**: tonos rosas/violetas (belleza capilar) + verde WhatsApp (#25D366) como acento CTA

## Evidence on Hand

- `SPEC.md` y `BETA-GUIDE.md` en esta carpeta (esta spec es la fuente de verdad)
- Teléfono/WhatsApp verificado: +53 5 4800850
- Registro MEP confirmado (Fabricación de jabones y detergentes, preparados de limpieza y artículos de belleza)
- Cobertura municipal definida: Holguín completo
- **Ausencias que NO fabricar**: horario, email, redes sociales, fotos reales del negocio, testimonios, precios exactos

## Product Principles

1. **Mobile-first real**: diseñar para 360px primero, escalar con progresión, no degradación.
2. **Vanilla honesto**: cero dependencias, código legible y comentado, sin build — lo que ves es lo que ship.
3. **Datos reales, nada inventado**: cada campo "no identificado" se marca pendiente; mejor vacío que falso.
4. **WhatsApp es el CTA rey**: visible, accesible, funcional desde el primer viewport.
5. **Beta impresionante, Alpha preparada**: cada `TODO(alpha)` documentado en código y `PENDIENTES-ALPHA.md`.

## Accessibility & Inclusion

- Contraste AA (4.5:1) en todo texto normal
- Foco visible (`:focus-visible`) en todos los interactivos
- Navegación completa por teclado (Tab, Enter, Esc)
- `aria-label` en botones solo-icono (menú, cerrar modal, WhatsApp)
- `prefers-reduced-motion` respetado en animaciones
- Touch targets ≥ 44px
- Imágenes con `alt` descriptivo
- Formulario con labels asociados y validación inline (sin `alert()`)