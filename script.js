// EfataWeb — pequeñas interacciones de la página
(function () {
  // Año actual en el pie de página
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Menú: fondo oscuro al bajar
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 30); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menú en celular (abrir / cerrar)
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Puerta que se abre al cargar
  var door = document.querySelector('.door');
  if (door) requestAnimationFrame(function () { setTimeout(function () { door.classList.add('is-open'); }, 200); });

  // Elementos que aparecen suavemente al bajar
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Ajusta la vista previa del portafolio al tamaño de la pantalla
  var screens = document.querySelectorAll('.browser__screen');
  function fitPreview() {
    screens.forEach(function (s) { s.style.setProperty('--s', s.clientWidth / 1440); });
  }
  fitPreview();
  window.addEventListener('resize', fitPreview);
})();
