/* =============================================================
   Shivani Centro Holístico — interacciones
   Regla: todo funciona SIN este archivo. El JS solo agrega movimiento.
   ============================================================= */

// Si la persona configuró "reducir movimiento" en su sistema, no animamos nada.
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* CINTA DE TERAPIAS ---------------------------------------------
   Se desplaza hacia la izquierda a medida que se scrollea hacia abajo
   (y vuelve si se scrollea hacia arriba). */
function iniciarCinta() {
  const cinta = document.querySelector('.cinta');
  if (!cinta || reducirMovimiento) return;

  const lista = cinta.querySelector('.cinta-lista');
  const VELOCIDAD = 0.35; // px de cinta por cada px de scroll
  let pendiente = false;  // evita pedir más de un cuadro de animación a la vez
  let visible = false;

  function actualizar() {
    // Ancho de UNA lista: al llegar ahí, volvemos a 0 (la segunda lista es idéntica)
    const ancho = lista.offsetWidth;
    const desplazamiento = (window.scrollY * VELOCIDAD) % ancho;
    cinta.style.setProperty('--desplazamiento', `${-desplazamiento}px`);
    pendiente = false;
  }

  function alScrollear() {
    // requestAnimationFrame: el cálculo se hace justo antes de que el navegador
    // pinte el siguiente cuadro, como mucho una vez por cuadro (60 por segundo).
    // Hacerlo directo en cada evento de scroll puede trabar la página.
    if (visible && !pendiente) {
      pendiente = true;
      requestAnimationFrame(actualizar);
    }
  }

  // IntersectionObserver: solo trabajamos mientras la cinta está en pantalla
  new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
  }).observe(cinta);

  // passive: le promete al navegador que no vamos a cancelar el scroll → scroll más fluido
  window.addEventListener('scroll', alScrollear, { passive: true });
  actualizar();
}

iniciarCinta();


/* VIDEOS DE YOUTUBE ----------------------------------------------
   Al hacer clic en una miniatura, la reemplazamos por el reproductor.
   Así el iframe (~500 KB) se descarga SOLO si alguien quiere ver el video. */
function iniciarVideos() {
  document.querySelectorAll('.video[data-video-id]').forEach((enlace) => {
    enlace.addEventListener('click', (evento) => {
      // Cmd/Ctrl/Shift + clic: la persona quiere abrirlo en otra pestaña. Respetamos eso.
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey) return;
      evento.preventDefault(); // evita que el link abra YouTube

      const id = enlace.dataset.videoId;
      const titulo = enlace.querySelector('.video-titulo').textContent;

      const iframe = document.createElement('iframe');
      iframe.className = 'video-reproductor';
      // youtube-nocookie: la versión de YouTube que no guarda cookies hasta que se da play
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      iframe.title = titulo; // los lectores de pantalla anuncian el iframe con este título
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      // YouTube exige saber desde qué sitio se embebe el video; sin esto puede negarse a reproducirlo
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';

      // Un iframe no puede ir dentro de un <a> (sería un elemento interactivo dentro de otro),
      // así que reemplazamos el link entero por un contenedor nuevo.
      const contenedor = document.createElement('div');
      contenedor.className = 'video';
      const tituloVisible = document.createElement('span');
      tituloVisible.className = 'video-titulo';
      tituloVisible.textContent = titulo;
      contenedor.append(iframe, tituloVisible);

      enlace.replaceWith(contenedor);
      iframe.focus(); // quien navega con teclado queda dentro del reproductor
    });
  });
}

iniciarVideos();


/* PORTADA DE BIENVENIDA ------------------------------------------
   Calcula cuánto se scrolleó la portada (0 = arriba de todo, 1 = ya salió)
   y se lo pasa al CSS como --progreso. El CSS decide qué hacer con ese número. */
function iniciarPortada() {
  const portada = document.querySelector('.portada');
  // Si no existe o está oculta (ya se vio en esta visita), no hay nada que hacer
  if (!portada || portada.offsetHeight === 0) return;

  let pendiente = false;

  function actualizar() {
    const progreso = Math.min(Math.max(window.scrollY / portada.offsetHeight, 0), 1);
    portada.style.setProperty('--progreso', progreso.toFixed(3));

    // Cuando la portada salió de pantalla, recordamos que ya se vio
    if (progreso > 0.95) {
      try { sessionStorage.setItem('portada-vista', '1'); } catch (e) { /* modo privado: no pasa nada */ }
    }
    pendiente = false;
  }

  window.addEventListener('scroll', () => {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(actualizar);
    }
  }, { passive: true });

  actualizar();
}

iniciarPortada();


/* APARICIÓN AL SCROLLEAR -----------------------------------------
   IntersectionObserver avisa cuando un elemento entra en pantalla:
   le agregamos .revelado (el CSS hace la animación) y dejamos de observarlo,
   así la animación ocurre UNA sola vez. */
function iniciarRevelado() {
  const elementos = document.querySelectorAll('[data-revelar]');

  // Qué elemento revelar cuando "el observado" entra en pantalla.
  // Normalmente es el mismo; para las imágenes, es la sección que las contiene.
  const aRevelar = new Map();

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        aRevelar.get(entrada.target).forEach((el) => el.classList.add('revelado'));
        observador.unobserve(entrada.target);
      }
    });
  }, {
    threshold: 0.15,                 // cuando se ve al menos el 15% del elemento
    rootMargin: '0px 0px -8% 0px',   // un poco antes del borde inferior: se ve "entrar"
  });

  elementos.forEach((elemento) => {
    // OJO: las imágenes con efecto cortina empiezan recortadas al 100% con clip-path,
    // y el navegador descuenta lo recortado al medir cuánto se ve: para él tienen 0%
    // visible y NUNCA se revelarían. Por eso observamos la sección que las contiene,
    // que no está recortada, y cuando entra en pantalla revelamos la imagen.
    const observado = elemento.dataset.revelar === 'imagen'
      ? elemento.closest('section') || elemento.parentElement
      : elemento;

    if (!aRevelar.has(observado)) {
      aRevelar.set(observado, []);
      observador.observe(observado);
    }
    aRevelar.get(observado).push(elemento);
  });
}

iniciarRevelado();


/* RELATO DE LA TRAYECTORIA (formaciones.html) ---------------------
   La pista ya se desliza sola con CSS (scroll-snap). El JS suma:
   flechas, contador, línea de tiempo y la penumbra de los capítulos
   que no se están leyendo. La fuente de verdad es SIEMPRE la posición
   del scroll: da igual si la persona usó el dedo, el trackpad,
   las flechas o el teclado, todo se actualiza desde el mismo lugar. */
function iniciarRelato() {
  const relato = document.querySelector('.relato');
  if (!relato) return;

  const pista = relato.querySelector('.relato-pista');
  const capitulos = [...pista.querySelectorAll('.capitulo')];
  const flechas = relato.querySelector('.relato-flechas');
  const linea = relato.querySelector('.relato-linea');
  const [anterior, siguiente] = flechas.querySelectorAll('.relato-flecha');
  const contador = relato.querySelector('.relato-actual');
  const hitos = [...linea.querySelectorAll('[data-ir]')];
  let actual = -1;
  let pendiente = false;

  // Recién ahora que sabemos que funcionan, mostramos los controles
  flechas.hidden = false;
  linea.hidden = false;

  // Cuánto hay que scrollear para que el capítulo i quede alineado.
  // offsetLeft no cambia con el scroll: es la posición del capítulo dentro de la pista.
  const posicion = (i) => capitulos[i].offsetLeft - capitulos[0].offsetLeft;

  function irA(i) {
    const destino = Math.max(0, Math.min(i, capitulos.length - 1));
    pista.scrollTo({ left: posicion(destino), behavior: reducirMovimiento ? 'auto' : 'smooth' });
  }

  function actualizar() {
    pendiente = false;
    const scroll = pista.scrollLeft;

    // Avance continuo para la línea (0 a 1): se mueve junto con el dedo
    const avance = Math.min(Math.max(scroll / posicion(capitulos.length - 1), 0), 1);
    linea.style.setProperty('--avance', avance.toFixed(3));

    // Capítulo actual: el más cercano a la posición del scroll
    let i = 0;
    capitulos.forEach((_, n) => {
      if (Math.abs(posicion(n) - scroll) < Math.abs(posicion(i) - scroll)) i = n;
    });
    if (i === actual) return; // nada cambió: no tocamos el DOM
    actual = i;

    capitulos.forEach((capitulo, n) => capitulo.classList.toggle('activo', n === i));
    hitos.forEach((hito, n) => {
      if (n === i) hito.setAttribute('aria-current', 'step');
      else hito.removeAttribute('aria-current');
      hito.classList.toggle('pasado', n < i);
    });
    contador.textContent = String(i + 1).padStart(2, '0');
    anterior.setAttribute('aria-disabled', i === 0);
    siguiente.setAttribute('aria-disabled', i === capitulos.length - 1);
  }

  function pedirActualizacion() {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(actualizar);
    }
  }

  anterior.addEventListener('click', () => irA(actual - 1));
  siguiente.addEventListener('click', () => irA(actual + 1));
  hitos.forEach((hito) => hito.addEventListener('click', () => irA(Number(hito.dataset.ir))));

  // Clic en un capítulo en penumbra: lo trae al frente
  capitulos.forEach((capitulo, n) => {
    capitulo.addEventListener('click', (evento) => {
      if (n !== actual && !evento.target.closest('a')) irA(n);
    });
  });

  pista.addEventListener('scroll', pedirActualizacion, { passive: true });
  // Al girar el celular o cambiar el tamaño de la ventana cambian las posiciones
  window.addEventListener('resize', pedirActualizacion);
  actualizar();
}

iniciarRelato();

// Aviso para la red de seguridad del <head>: el JS cargó bien
window.shivaniListo = true;
