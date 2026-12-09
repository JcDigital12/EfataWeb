// =========================================================
// Efatá Web — animaciones e interacciones
// Todo funciona solo; no hace falta tocar este archivo.
// =========================================================
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s) { return document.querySelector(s); };
  var clamp = function (v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, v)); };

  // Año actual en el pie de página
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Menú ---------- */
  var nav = $('#nav'), toggle = $('#menuToggle'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Marca en el menú la sección que estás viendo
  var links = menu.querySelectorAll('a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['servicios', 'portafolio', 'proceso', 'preguntas', 'contacto'].forEach(function (id) { secObs.observe(document.getElementById(id)); });
  }

  /* ---------- Elementos que aparecen al bajar ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Palabras del versículo (se iluminan una a una) ---------- */
  var quote = $('#wordsQuote'), words = [];
  if (quote) {
    var keys = /^(Efatá,|Sé|abierto\.»)$/;
    quote.innerHTML = quote.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="w' + (keys.test(w) ? ' key' : '') + '">' + w + '</span>';
    }).join(' ');
    words = quote.querySelectorAll('.w');
  }

  /* ---------- Vistas en vivo del portafolio (se ajustan al tamaño) ---------- */
  var screens = document.querySelectorAll('.screen');
  function fitScreens() {
    screens.forEach(function (s) {
      var w = +s.dataset.w, h = +s.dataset.h, f = s.querySelector('iframe');
      if (!f) return;
      f.style.width = w + 'px'; f.style.height = h + 'px';
      f.style.transform = 'scale(' + s.clientWidth / w + ')';
    });
  }

  /* ---------- La puerta ---------- */
  var hero = $('#inicio'), door = $('#door'), leaf = $('#doorLeaf'), doorWrap = $('#doorWrap');
  var heroText = $('#heroText'), flash = $('#heroFlash'), hint = $('#heroHint');
  var arches = document.querySelectorAll('.hero__arch');
  var START_ANGLE = 34;            // qué tan abierta empieza la puerta
  var leafAngle = 0;

  // Al cargar: la puerta se entreabre sola
  if (!reduce) {
    leaf.classList.add('is-intro');
    setTimeout(function () { leafAngle = START_ANGLE; leaf.style.transform = 'rotateY(' + START_ANGLE + 'deg)'; }, 700);
    setTimeout(function () { leaf.classList.remove('is-intro'); }, 2600);
  }

  function updateHero(vw, vh) {
    var rect = hero.getBoundingClientRect();
    var total = hero.offsetHeight - vh;
    var p = total > 0 ? clamp(-rect.top / total) : 0;

    // 1) La puerta se abre del todo
    var open = clamp(p / 0.4);
    var eased = 1 - Math.pow(1 - open, 2);
    var angle = leafAngle + eased * (88 - leafAngle);
    leaf.style.transform = 'rotateY(' + angle.toFixed(2) + 'deg)';
    door.style.setProperty('--glow', (0.5 + eased * 0.5).toFixed(3));
    door.style.setProperty('--floor', (0.6 + eased * 0.6).toFixed(3));

    // 2) El texto se va
    var t = clamp((p - 0.22) / 0.25);
    heroText.style.opacity = 1 - t;
    heroText.style.transform = 'translateY(' + (-50 * t) + 'px)';
    hint.style.opacity = 1 - clamp(p / 0.06);

    // 3) Entras por la puerta (zoom hacia la luz)
    var z = clamp((p - 0.38) / 0.5);
    var dw = door.offsetWidth, dh = door.offsetHeight;
    var wr = doorWrap.getBoundingClientRect();
    var ox = wr.left + (wr.width - dw) / 2 + dw * 0.62;
    var oy = wr.top + dh * 0.46;
    var maxScale = Math.max(vw, vh) / dw * 4;
    var s = 1 + Math.pow(z, 3) * maxScale;
    var move = 1 - Math.pow(1 - z, 2);
    door.style.transform = z > 0
      ? 'translate(' + ((vw / 2 - ox) * move).toFixed(1) + 'px,' + ((vh / 2 - oy) * move).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')'
      : '';

    // 4) Destello dorado que te lleva a la próxima sección
    flash.style.opacity = clamp((p - 0.74) / 0.2);

    arches.forEach(function (a, i) { a.style.transform = 'translateY(' + (-p * 120) + 'px) scale(' + (1 + p * 0.15) + ')'; });
  }

  /* ---------- Otros efectos al bajar ---------- */
  var progress = $('#progress'), marquee = $('#marquee');
  var works = document.querySelectorAll('.work'), steps = document.querySelectorAll('.step'), stepsBox = $('#steps'), stepsLine = $('#stepsLine');
  var lastY = window.scrollY;

  function update() {
    var vw = window.innerWidth, vh = window.innerHeight, y = window.scrollY;
    var docH = document.documentElement.scrollHeight - vh;

    // Barra de progreso
    progress.style.transform = 'scaleX(' + (docH > 0 ? y / docH : 0) + ')';

    // Menú: fondo al bajar; se esconde al bajar y aparece al subir
    nav.classList.toggle('is-scrolled', y > 30);
    var pastHero = y > hero.offsetHeight - vh * 0.5;
    if (!menu.classList.contains('is-open')) nav.classList.toggle('is-hidden', pastHero && y > lastY + 4);
    if (y < lastY - 4 || !pastHero) nav.classList.remove('is-hidden');
    lastY = y;

    if (reduce) return;

    updateHero(vw, vh);

    // Versículo: palabras que se encienden
    if (words.length) {
      var qr = quote.getBoundingClientRect();
      var f = clamp((vh * 0.85 - qr.top) / (vh * 0.55));
      var on = Math.round(f * words.length);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < on);
    }

    // Franja de palabras que se desliza
    var mr = marquee.getBoundingClientRect();
    if (mr.bottom > -50 && mr.top < vh + 50) {
      var third = marquee.scrollWidth / 3;
      var x = ((mr.top * 0.6) % third) - third;
      marquee.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
    }

    // Portafolio: las tarjetas se enderezan en 3D, una detrás de otra
    works.forEach(function (w, i) {
      var r = w.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var stagger = vw > 760 ? i * 0.12 : 0;
      var q = clamp((vh - r.top) / (vh * 0.6) - stagger);
      var e = 1 - Math.pow(1 - q, 3);
      w.style.transform = 'rotateX(' + ((1 - e) * 30).toFixed(2) + 'deg) translateY(' + ((1 - e) * 60).toFixed(1) + 'px) scale(' + (0.9 + e * 0.1).toFixed(3) + ')';
      w.style.opacity = (0.2 + e * 0.8).toFixed(3);
    });

    // Proceso: la línea se dibuja y se encienden los pasos
    var br = stepsBox.getBoundingClientRect();
    var lp = clamp((vh * 0.8 - br.top) / (br.height + vh * 0.25));
    stepsLine.style.transform = 'scaleX(' + lp + ')';
    steps.forEach(function (st, i) {
      var r = st.getBoundingClientRect();
      var desktop = vw > 1024;
      st.classList.toggle('is-on', desktop ? lp >= (i + 0.15) / steps.length : r.top < vh * 0.72);
    });
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { fitScreens(); onScroll(); });
  fitScreens();
  update();

  if (reduce) {
    Array.prototype.forEach.call(words, function (w) { w.classList.add('on'); });
    steps.forEach(function (s) { s.classList.add('is-on'); });
    stepsLine.style.transform = 'scaleX(1)';
  }

  /* ---------- Efectos con el ratón (solo computadora) ---------- */
  if (finePointer && !reduce) {
    // Luz que sigue el ratón en la portada
    var stage = $('.hero__stage');
    stage.addEventListener('mousemove', function (e) {
      stage.style.setProperty('--mx', e.clientX + 'px');
      stage.style.setProperty('--my', e.clientY + 'px');
    });

    // Tarjetas que se inclinan
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.classList.add('is-tilting');
        card.style.transform = 'rotateX(' + ((0.5 - py) * 10).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 12).toFixed(2) + 'deg) translateY(-6px)';
        card.style.setProperty('--gx', px * 100 + '%');
        card.style.setProperty('--gy', py * 100 + '%');
      });
      card.addEventListener('mouseleave', function () {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });

    // Botones "magnéticos" que siguen un poquito el ratón
    document.querySelectorAll('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- Visor de imagen en grande ---------- */
  var lb = $('#lightbox'), lbImg = $('#lightboxImg');
  document.querySelectorAll('.work__shot').forEach(function (b) {
    b.addEventListener('click', function () {
      lbImg.src = b.dataset.full; lbImg.alt = b.dataset.alt || '';
      if (lb.showModal) lb.showModal(); else window.open(b.dataset.full, '_blank');
    });
  });
  $('#lightboxClose').addEventListener('click', function () { lb.close(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });

  /* ---------- Preguntas: solo una abierta a la vez ---------- */
  var faqs = document.querySelectorAll('.faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
