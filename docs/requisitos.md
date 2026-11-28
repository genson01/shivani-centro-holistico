# Requisitos — Shivani Centro Holístico

## Objetivo
1. **Principal:** que la persona pida un turno por WhatsApp.
2. Que vea su canal de YouTube y la siga en Instagram.
3. Que conozca quién es ella, qué hace y cómo trabaja.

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
- `index.html`: hero con CTA a WhatsApp, resumen de servicios, videos de YouTube, cierre.
- `sobre-mi.html`: historia, formación y enfoque.
- `terapias.html`: sesiones individuales agrupadas por categoría, cómo es una sesión y preguntas frecuentes.
- `formaciones.html`: talleres y cursos certificados.
- En todas las páginas: header, footer con redes y zona, botón flotante de WhatsApp.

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

## Identidad visual
- Logo a crear: tipografía formal "Shivani Centro Holístico" + silueta de mujer meditando, basada en su foto de perfil.
- Paleta de colores: pendiente.

## Pendiente
- [ ] Agrupar las terapias en categorías (validar con ella).
- [ ] Modalidad de cada terapia: presencial, online o ambas.
- [ ] Qué se da como sesión y qué como taller o curso.
- [ ] Número de WhatsApp, usuario de Instagram y canal de YouTube.
- [ ] Textos de la bio y de cada servicio.
- [ ] Videos de YouTube a destacar.
