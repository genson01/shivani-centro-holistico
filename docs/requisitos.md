# Requisitos — Shivani Centro Holístico

## Objetivo
1. **Principal:** que la persona pida un turno por WhatsApp.
2. Que vea su canal de YouTube y la siga en Instagram.
3. Que conozca quién es ella, qué hace y cómo trabaja.

## Quién es
- **Viviana**: profesora holística espiritual y responsable de Shivani Centro Holístico.
- Voz de los textos: primera persona (Viviana), salvo en cursos y certificados, donde habla "el centro".

## Público y modalidad
- Personas mayores de 18 años.
- Atención presencial en **Tandil** y online por videollamada.

## Oferta
- **Sesiones individuales** (presenciales y por videollamada). Los precios varían según la terapia y se consultan por WhatsApp; no se publican.
- **Talleres grupales.**
- **Cursos con certificado emitido por Shivani Centro Holístico** (no es un título oficial; redactarlo así).

### Terapias
Reiki · Limpieza energética · Tarot · **Constelaciones familiares (destacada)** ·
Biodecodificación · Hipnosis (traumas, bajar de peso, dejar de fumar, etc.) ·
Trabajo con la mente inconsciente (9 niveles lógicos) · Sanación del útero ·
Sanar el niño interior · Munay Ki (chamanismo) · Iniciaciones y apertura ·
Regresiones a vidas pasadas · Meditación / Yoga

## Mapa del sitio
- `index.html`: bienvenida, hero con CTA a WhatsApp, constelaciones, índice de terapias por categoría, presentación de Viviana, videos de YouTube, cierre.
- `formaciones.html`: trayectoria de Viviana (relato en slide + certificados), cursos con certificado y talleres grupales.
- En todas las páginas: header, footer con redes y zona, botón flotante de WhatsApp.

Páginas descartadas:
- `sobre-mi.html`: su historia vive en Formaciones, junto a los certificados que la respaldan.
- `terapias.html`: alcanza con el índice del inicio; el detalle de cada terapia se consulta por WhatsApp (cada categoría tiene su link con mensaje precargado).

## Decisiones técnicas
| Decisión | Motivo |
|---|---|
| HTML/CSS/JS puro + GitHub Pages | No hace falta backend; es gratis; es el stack que conozco. |
| Sin formulario de contacto | Toda la conversión pasa por WhatsApp y así no guardamos datos personales. |
| Links `wa.me` con mensaje precargado por servicio | Ella sabe de entrada por qué servicio le consultan. |
| Videos de YouTube elegidos a mano y con carga diferida | La API expondría la key; los iframes pesan mucho. |
| Instagram solo como enlace | Los widgets de feed pesan, se rompen y algunos meten publicidad. |
| Sin testimonios | Protege la identidad de las personas que atiende. La confianza la generan la bio, las fotos y los videos. |
| Originales en `_originales/` (ignorado por git) | Pesan mucho y pueden tener metadatos GPS. Solo se publican versiones optimizadas. |
| Aviso de responsabilidad | Las terapias acompañan y no reemplazan un tratamiento médico o psicológico. |

## Dominio
Primero `usuario.github.io`. Cuando el sitio esté terminado se compra un dominio propio.

## Contacto y redes
- WhatsApp: +54 9 2494 467049 → `https://wa.me/5492494467049?text=...`
- YouTube: https://www.youtube.com/@vivigenson3229
- Instagram: [@centro.holistico.shivani](https://www.instagram.com/centro.holistico.shivani/)

## Identidad visual
- Referencia de logo: `_originales/logo-referencia/` (imagen generada con IA: loto dorado + "SHIVANI / CENTRO HOLÍSTICO").
- Hay que rehacerlo en SVG con fondo transparente y en tres variantes: completo (vertical), horizontal (header) e isotipo (favicon y redes).
- Tipografías: serif elegante para el nombre (tipo Cinzel o Cormorant) + sans geométrica espaciada para el bajado (tipo Montserrat).
- Paleta: dorado, crema y blanco (los valores exactos se sacan del logo).
- A definir: si el logo es solo el loto o se combina con una silueta meditando.

## Pendiente
- [ ] Agrupar las terapias en categorías (validar con ella).
- [ ] Modalidad de cada terapia: presencial, online o ambas.
- [ ] Qué se da como sesión y qué como taller o curso.
- [x] Número de WhatsApp y canal de YouTube.
- [x] Usuario de Instagram.
- [ ] Textos de la bio y de cada servicio.
- [ ] Videos de YouTube a destacar.
