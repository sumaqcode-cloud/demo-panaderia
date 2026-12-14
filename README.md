# Panadería El Trigo de Oro — Plantilla demo

Landing page para negocio local, hecha con **HTML, CSS y JavaScript puro** (sin frameworks ni dependencias).

**Estilo:** Papel kraft, dorado de trigo y etiquetas de máquina de escribir.

## Qué incluye
- **Reloj del horno**: muestra la próxima horneada y cuánto falta (hora de Lima), y marca lo que ya salió o está saliendo.
- **La vitrina**: productos como fotos tipo polaroid con etiqueta de precio y botón *Separar*.
- Proceso de **masa madre** en 4 pasos.
- **Encarga tu torta**: tipo, tamaño, fecha (con días mínimos de anticipación) y texto en la torta.
- Cupón de desayuno y notas de clientes.
- Botón flotante y enlaces a **WhatsApp** con mensajes ya escritos.
- Indicador **Abierto / Cerrado** automático, menú móvil, diseño adaptable y animaciones suaves.
- Mapa de Google, horarios y redes sociales.

## Cómo personalizar
Todo se edita en **`config/site-config.js`**, sin tocar el HTML:

- Nombre, teléfono, WhatsApp (`whatsapp: '51XXXXXXXXX'`), correo, dirección y horarios.
- `openingHours`: horario real para el indicador *Abierto / Cerrado* (0 = domingo).
- `social`: deja el valor vacío (`''`) para ocultar una red.
- `bakes`: horneadas del día (hora y nombre).
- `products`: nombre, categoría, precio, `per` (la docena, la unidad…), descripción, foto y `tag`.
- `cakes`, `cakeSizes`, `cakeNoticeDays`, `promo` y `testimonials`.
- Créditos de las fotos en `assets/images/CREDITS.md`.
- `messages`: textos que se envían por WhatsApp.

Los colores y la tipografía están al inicio de `css/style.css` (variables `:root`).

## Estructura
```
index.html
config/site-config.js   ← datos del negocio
css/style.css           ← estilos
css/responsive.css      ← celular y tablet
js/main.js              ← menú, WhatsApp, horario, formularios (común)
js/catalog.js           ← secciones propias de este rubro
js/contact.js           ← ayudas del formulario
assets/                 ← logo y fotos
```

## Publicar
Sube la carpeta tal cual (con `index.html` en la raíz) a GitHub y conéctala a Cloudflare Pages: sin comando de build y con el directorio de salida `/`.

---
Negocio ficticio de demostración · Plantilla de [SumaqCodeStudio](https://sumaqcodestudio.com/)
