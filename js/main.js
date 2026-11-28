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
