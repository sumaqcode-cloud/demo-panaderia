# Plantilla 15 - Panadería / Pastelería Artesanal

Plantilla cálida, aromática y artesanal diseñada para panaderías, pastelerías y cafeterías de barrio. Enfocada en la exhibición de panes diarios, tortas y pedidos rápidos por WhatsApp.

## 🚀 Características
- **Diseño cálido y acogedor:** tonos café trigo (`#6b4226`), dorado pan (`#d4a373`) y crema papel (`#fffdf9`).
- **Catálogo de horno:** panes tradicionales, masa madre, tortas y bocaditos con filtros por categoría, categorías clicables e insignia de "más pedido".
- **Pedidos y tortas:** botones directos para apartar pan fresco o encargar tortas por WhatsApp.
- **Promociones:** sección de ofertas del día configurable (se oculta sola si no hay promociones).
- **Opiniones:** testimonios de clientes configurables con calificación en estrellas (se ocultan si no hay).
- **Estado en vivo:** insignia "Abierto ahora" o "Cerrado · abre…" calculada desde `openingHours`.
- **Navegación cómoda:** scrollspy en el menú, sombra del header al hacer scroll, animaciones de aparición, botón de volver arriba y WhatsApp flotante.
- **Preguntas frecuentes:** acordeón nativo (`<details>`) con datos estructurados `FAQPage`.
- **Responsive:** menú móvil accesible, grids adaptables y respeto por `prefers-reduced-motion`.
- **Accesibilidad y SEO:** navegación por teclado, `aria-*`, `lang`, meta description, Open Graph/Twitter, datos estructurados JSON-LD (`Bakery` y `FAQPage`) y `robots.txt`.
- **Independiente:** todo se gestiona desde `config/site-config.js`, sin frameworks ni dependencias.

## 📁 Estructura
```
index.html
robots.txt
manifest.webmanifest    ← manifiesto PWA (color de tema e iconos)
config/site-config.js     ← datos del negocio, catálogo y promociones
css/style.css             ← estilos base
css/responsive.css        ← adaptaciones por breakpoint
js/main.js                ← configuración, menú y enlaces de WhatsApp
js/catalog.js             ← categorías, productos, filtros, promociones y opiniones
js/contact.js             ← formulario → WhatsApp
assets/
  logo/favicon.svg
  logo/icon-192.png       ← iconos PWA
  logo/icon-512.png
  logo/icon-maskable-512.png
  logo/apple-touch-icon.png
  images/og-cover.jpg     ← portada 1200×630 para redes sociales
  images/CREDITS.md       ← créditos de las fotos (Pexels)
  images/hero/            ← imagen del hero
  images/about/           ← imagen de "Nosotros"
  images/categories/      ← imágenes de categorías
  images/products/        ← imágenes de productos
  images/gallery/         ← imágenes de promociones
```

## ✏️ Cómo personalizar

1. **Datos del negocio:** edita `config/site-config.js` (nombre, teléfono, WhatsApp, dirección, horarios, redes, textos). Mantén `schedule` (texto visible) y `openingHours` (cálculo de abierto/cerrado) coherentes entre sí.
2. **Productos y precios:** en el mismo archivo, edita los arrays `products`, `promotions` y `testimonials`. La propiedad `featured: true` muestra la insignia "Más pedido"; las opiniones se ocultan si el array está vacío.
3. **Imágenes:** las fotos actuales son de **Pexels** (gratuitas) y ya están recortadas a las proporciones de cada sección. Para cambiarlas, reemplaza el archivo manteniendo el nombre (`hero.jpg`, `panes.jpg`, `ciabatta.jpg`, etc.) o actualiza la ruta `image` en `config/site-config.js` (productos, categorías y promociones) o el `src` en `index.html` (hero y “Nosotros”). Tamaños recomendados: hero 1200×900, nosotros 1000×800, categorías 400×400, productos 800×600, promoción 1000×750 y `og-cover.jpg` 1200×630. Al publicar, usa URLs absolutas para `og:image` y para el campo `image` del JSON-LD. Créditos y enlaces de las fotos en `assets/images/CREDITS.md`. Las ilustraciones SVG originales se conservan como respaldo, pero la página ya no las usa (salvo `map.svg`, `placeholder.svg` y el favicon).
4. **Preguntas frecuentes:** edita los bloques `<details class="faq-item">` en `index.html` y mantén sincronizado el JSON-LD `FAQPage` del `<head>`.
5. **Colores:** cambia las variables CSS en `:root` dentro de `css/style.css`.
6. **Mapa:** sustituye `mapEmbedUrl` y `mapLink` por los enlaces de Google Maps de tu negocio. El mapa interactivo solo se incrusta cuando la página se sirve por HTTP/HTTPS; en local (`file://`) o en previsualizaciones se muestra `assets/images/map.svg` con el botón "Cómo llegar".

> Si una imagen falta, se muestra automáticamente `assets/images/placeholder.svg` (sin depender de servicios externos).

---
Diseñado por **Sumaq Code Studio**
