# Shivani Centro Holístico

Sitio web de **Shivani Centro Holístico**, el espacio de terapias holísticas de Viviana Genson en Tandil (presencial y online).

El objetivo principal del sitio es que la gente **pida turno por WhatsApp**. Después, que conozca el canal de YouTube y la trayectoria de Viviana.

- **Sitio publicado:** <https://genson01.github.io/shivani-centro-holistico/>
- **Dominio:** _pendiente: `centroholisticoshivani.com.ar`_

---

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Bienvenida animada con el loto, hero, constelaciones familiares, índice de terapias, presentación, videos de YouTube y cierre |
| `formaciones.html` | Trayectoria (mural de certificados, relato en slide y diplomas), cursos con certificado y talleres |

No hay página de terapias ni "sobre mí": cada terapia se consulta por WhatsApp y la historia de Viviana vive en Formaciones. El porqué está en [`docs/requisitos.md`](docs/requisitos.md).

## Tecnología

HTML, CSS y JavaScript puros: sin frameworks, sin dependencias y sin paso de build. Se publica tal cual en GitHub Pages.

Principios que sigue el código:

- **Mobile first.** El CSS base es para celular y los `@media (min-width: …)` agregan el diseño de pantallas grandes.
- **Todo funciona sin JavaScript.** El JS solo suma movimiento. Si `js/main.js` no carga en 3 segundos, un script del `<head>` saca la clase `js` y todo se muestra.
- **Accesible.**
  - Contraste WCAG AA medido.
  - Link "Saltar al contenido", foco visible y áreas táctiles de 44px.
  - Respeta "reducir movimiento" del sistema (`prefers-reduced-motion`).
- **Liviano.**
  - Imágenes en varios tamaños (`srcset`), con `loading="lazy"` y con `width`/`height` para que la página no "salte" al cargar.
  - Los videos de YouTube cargan su reproductor recién al hacer clic.

## Estructura

```
index.html            Página de inicio
formaciones.html      Trayectoria, cursos y talleres
css/styles.css        Todos los estilos, en secciones numeradas (ver el índice abajo)
js/main.js            Interacciones: cinta, videos, bienvenida, apariciones, slide
assets/logo/          Isotipo, favicon e ícono para iPhone
assets/img/           Fotos ya optimizadas y SIN metadatos
herramientas/         Scripts para procesar fotos nuevas
docs/                 Requisitos, wireframe original y prueba del logo
_originales/          Fotos originales (NO se suben: están en .gitignore)
```

Secciones de `css/styles.css`: 1 Variables · 2 Reset · 3 Base y tipografía · 4 Utilidades · 5 Botones · 6 Marca · 7 Header · 8 Footer · 9 WhatsApp flotante · 10 Hero · 11 Componentes compartidos · 12 Cinta · 13 Constelaciones · 14 Índice de terapias · 15 Viviana · 16 Videos · 17 Cierre · 18 Portada de bienvenida · 19 Aparición al scrollear · 20 Formaciones.

## Verlo en tu compu

```bash
python3 -m http.server 8000
```

Abrí <http://localhost:8000>. Se puede abrir `index.html` con doble clic, pero conviene el servidor: así los videos de YouTube se comportan igual que en el sitio publicado.

Para verlo **en el celular**, conectá el celular a la misma red wifi y abrí `http://<IP-de-tu-compu>:8000`. La IP está en Ajustes del Sistema → Wi-Fi → Detalles.

---

## Tareas de mantenimiento

### Cambiar textos

Los textos que todavía tiene que escribir o revisar Viviana están marcados con un comentario:

```bash
grep -n "PROVISORIO\|PENDIENTE" *.html
```

**Voz del sitio:**
- En primera persona, como Viviana: "te acompaño", "escribime".
- Salvo en cursos y certificados, donde habla **el centro**: "Shivani dicta cursos…", "certificado emitido por el centro".
- Siempre con voseo.

### Cambiar el número de WhatsApp

El número aparece en todos los links de WhatsApp de las dos páginas. Buscalo y reemplazalo en todos lados:

```bash
grep -n "5492494467049" *.html
```

El formato de `wa.me` es: código de país (54) + 9 + característica sin 0 + número sin 15.

Cada link trae un mensaje ya escrito (`?text=…`) para que Viviana sepa de entrada por qué le escriben. El texto va codificado para URL: el espacio es `%20`, la `á` es `%C3%A1`, la `é` es `%C3%A9`, etc. Para codificar un mensaje nuevo, en la consola del navegador:

```js
encodeURIComponent('Hola Viviana! Quiero consultar por reiki.')
```

### Cambiar los videos de YouTube

En `index.html`, sección **6. YOUTUBE**, cada video tiene su ID en **tres** lugares: el `href`, el `data-video-id` y la miniatura (`i.ytimg.com/vi/ID/hqdefault.jpg`). El ID es lo que viene después de `watch?v=` en la URL del video. Actualizá también el título visible.

### Agregar o cambiar una foto

⚠️ **Las fotos del celular llevan la ubicación GPS de donde se sacaron.** Nunca subas una foto original al repo.

1. Guardá el original en `_originales/`. Esa carpeta no se sube nunca.
2. Procesala con las herramientas, que funcionan en macOS:

   ```bash
   swift herramientas/procesar.swift _originales/foto.HEIC /tmp/foto.jpg 1200 0.62 --tono --recorte x,y,ancho,alto
   python3 herramientas/limpiar_jpeg.py /tmp/foto.jpg assets/img/nombre-1200.jpg
   ```

   - `procesar.swift` endereza, recorta, achica y aplica el tono cálido del sitio.
   - `limpiar_jpeg.py` borra los metadatos que quedan (EXIF, GPS, IPTC).
   - Las opciones están explicadas al principio de `procesar.swift`.
3. Exportá **dos tamaños**, por ejemplo 800 y 1400 de ancho, y usalos con `srcset`, siguiendo las imágenes que ya hay.
4. Comprobá que no quedó nada (revisa todas las fotos del sitio de una vez):

   ```bash
   python3 herramientas/limpiar_jpeg.py --verificar assets/img/*.jpg
   ```

   Tiene que decir `ok` en todas. El chequeo lee solo la cabecera del JPEG, que es donde
   están los metadatos. Buscar "GPS" en todo el archivo no sirve: da falsos positivos.

5. Escribí un `alt` que describa la foto para quien no la ve.

### Vista previa al compartir el link

La imagen que aparece al mandar el link por WhatsApp es `assets/img/og-shivani.jpg` (1200 × 630 px). Está declarada en el `<head>` de cada página con `og:image`, junto con `og:url` y `canonical`.

Estas etiquetas necesitan la **URL completa**. Si cambia la dirección del sitio (por ejemplo, al conectar el dominio), hay que actualizarlas en las dos páginas:

```bash
grep -n "genson01.github.io" *.html
```

WhatsApp guarda la vista previa en caché: después de un cambio, la imagen nueva puede tardar en aparecer en links que ya se compartieron.

### Animaciones al scrollear

Cualquier elemento con `data-revelar` aparece con un fundido cuando entra en pantalla. Con `data-revelar="imagen"` se descubre como una cortina. Para escalonar varios elementos se usa `style="--retraso: 1"`, `2`, `3`…, con 120 ms entre uno y otro.

### Colores y tipografías

Están todos en las variables del principio de `css/styles.css`, sección 1. Si cambia un color, se cambia ahí y nada más. Los contrastes de cada color están anotados al lado: si cambiás uno, volvé a medirlo.

---

## Privacidad: reglas del proyecto

- **No se publican testimonios ni nombres de consultantes.** Viviana cuida la identidad de las personas que acompaña.
- **No se suben fotos originales**, porque tienen GPS. Ver "Agregar o cambiar una foto".
- **No se publican datos personales de documentos.** En los diplomas se desenfocó el número de documento. Cualquier certificado nuevo se revisa con zoom antes de subirlo.
- **El sitio no tiene formularios** y no guarda datos de nadie: todo el contacto pasa por WhatsApp.

## Flujo de trabajo con Git

- `main` es lo que está publicado: **solo recibe merges** de pull requests.
- Cada cambio va en su rama: `feat/…` (algo nuevo), `fix/…` (arreglo), `docs/…` (documentación), `refactor/…` (reorganizar sin cambiar lo que se ve).
- Mensajes de commit en español y en presente, con prefijo: `feat(formaciones): …`, `fix: …`.
- Antes del merge, pasá las páginas cambiadas por el [validador del W3C](https://validator.w3.org/nu/).

## Publicación

GitHub Pages, publicando desde `main`, carpeta raíz. Cada merge a `main` actualiza el sitio en uno o dos minutos.

## Pendientes

- [x] Activar GitHub Pages
- [x] Vista previa al compartir (`og:image`), con la URL de GitHub Pages
- [ ] Dominio `centroholisticoshivani.com.ar`: NIC Argentina → DNS en Cloudflare → GitHub Pages
- [ ] Cuando haya dominio: actualizar `og:url`, `og:image` y `canonical` (ver "Vista previa al compartir el link")
- [ ] Usuario de Instagram (footer)
- [ ] Foto de Viviana para la sección "Hola, soy Viviana"
- [ ] Textos definitivos (comentarios PROVISORIO)
- [ ] Cursos y talleres reales en Formaciones (comentarios PENDIENTE)
