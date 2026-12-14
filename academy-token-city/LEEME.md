# Landing · Formación in-company en tokenización (Token City Academy)

Web estática de una sola página para publicar en **https://academy.token-city.com/**.
No necesita servidor, base de datos ni compilación: basta con subir los archivos.

## Contenido del paquete

```
index.html               Página completa (HTML)
academy.css              Hoja de estilos propia (estilo token-city.com, modo oscuro y claro)
academy.js               Botón flotante (modo oscuro/claro e idioma ES/EN) y animaciones de entrada al hacer scroll
images/token-city-logo.svg  Logo de Token City (blanco) de la cabecera y el pie
images/yael-oaknin.jpg   Foto de la ponente (600 × 600 px)
images/og-academy.jpg    Miniatura al compartir en redes (1200 × 630 px)
images/favicon.ico, favicon-32.png, favicon-192.png, apple-touch-icon.png  Favicon «TC» (generados desde images/TC-1 (1).png)
LEEME.md                 Este archivo
```

## Cómo publicarla

1. Subir `index.html`, `academy.css`, `academy.js` y la carpeta `images/` a la raíz del hosting del subdominio `academy.token-city.com`, respetando la estructura de carpetas.
2. DNS: crear el registro del subdominio `academy` en la zona de `token-city.com` (CNAME o A, según el hosting elegido).
3. Activar HTTPS (certificado SSL) y redirigir `http://` a `https://`. Las etiquetas `canonical` y `og:url` ya apuntan a `https://academy.token-city.com/`.
4. Comprobar que `https://academy.token-city.com/images/og-academy.jpg` carga (es la imagen al compartir en LinkedIn y WhatsApp).

Cualquier hosting estático sirve: el mismo servidor de token-city.com, Netlify, Vercel, Cloudflare Pages, GitHub Pages o un bucket S3 con CloudFront.

## Dependencias externas

- **Google Fonts** (Montserrat y JetBrains Mono), cargadas desde `fonts.googleapis.com`. Para no transferir la IP de los visitantes a Google (RGPD), se recomienda alojar las fuentes en el propio servidor y cambiar el `<link>` del `<head>`.
- No hay cookies ni formularios. El único script es `academy.js` (propio, sin librerías): guarda en `localStorage` el modo (`themePreference`) y el idioma (`tcav-lang`), las mismas claves que token-city.com. Sin preferencia guardada, el modo sigue al sistema y a la hora (de noche, oscuro). Las preguntas frecuentes se despliegan con HTML nativo `<details>`. Las animaciones de entrada y los anillos que giran alrededor de la foto de la ponente se desactivan si el visitante tiene activado «reducir movimiento» en su sistema.
- Todos los textos están en español e inglés (`<span class="lang-es">` / `<span class="lang-en">`). Al cambiar de idioma también cambian el título de la pestaña, el `lang` del documento y el email prerrellenado de «Solicitar propuesta». El botón «Solicitar propuesta» abre el correo del visitante con un email a `sales@token-city.com`.

## Enlaces que contiene

| Enlace | Destino |
| --- | --- |
| Solicitar propuesta / email | `mailto:sales@token-city.com` |
| Perfil de la ponente | https://es.linkedin.com/in/yaelhoaknin |
| Política de privacidad | https://www.token-city.com/privacy-policy |
| Contacto | https://www.token-city.com/contact |

## Opcional (recomendado)

- **Favicon**: añadir el icono de Token City en `<head>` (`<link rel="icon" href="/favicon.ico">`).
- **Analítica**: hay un comentario en `<head>` donde pegar Google Analytics o Tag Manager. Si se añade, hace falta banner de consentimiento de cookies.
- **Formulario**: si se prefiere un formulario en vez de `mailto:`, sustituir el botón de la sección `#propuesta` por el formulario del CRM (HubSpot, etc.).
- **Aviso legal**: valorar enlazar también el aviso legal de token-city.com en el pie.

## Comprobaciones antes de anunciarla

- [ ] Carga en `https://academy.token-city.com/` con candado (HTTPS)
- [ ] Se ve la foto de la ponente
- [ ] Los botones «Solicitar propuesta» bajan a la sección final y abren un email a sales@token-city.com
- [ ] El enlace de LinkedIn abre en una pestaña nueva
- [ ] En móvil no hay desplazamiento horizontal y el menú superior se oculta
- [ ] Al compartir la URL en LinkedIn aparecen título, descripción e imagen (comprobar con el Post Inspector de LinkedIn)
