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
  var hero = $('#inicio'), stage = $('.hero__stage'), door = $('#door'), doorFloor = $('#doorFloor'), leaf = $('#doorLeaf'), doorWrap = $('#doorWrap');
  var heroText = $('#heroText'), flash = $('#heroFlash'), hint = $('#heroHint');
  var arches = document.querySelectorAll('.hero__arch');
  var START_ANGLE = 34;            // qué tan abierta empieza la puerta
  var leafAngle = 0;

  // Al cargar: la puerta se entreabre sola
  if (!reduce) {
    leaf.classList.add('is-intro');
    setTimeout(function () { leafAngle = START_ANGLE; leaf.style.transform = 'rotateY(' + START_ANGLE + 'deg)'; }, 700);
    setTimeout(function () { leaf.classList.remove('is-intro'); onScroll(); }, 2600);
  }

  /* ---------- Medidas guardadas (para no medir la página en cada movimiento: así fluye en el celular) ---------- */
  var progress = $('#progress'), marquee = $('#marquee');
  var works = document.querySelectorAll('.work'), steps = document.querySelectorAll('.step'), stepsBox = $('#steps'), stepsLine = $('#stepsLine');
  var M = {};
  // Posición en la página sin contar transformaciones (las tarjetas giran, pero su lugar no cambia)
  function docTop(el) { var t = 0; while (el) { t += el.offsetTop; el = el.offsetParent; } return t; }
  function measure() {
    var vw = window.innerWidth, vh = window.innerHeight;
    M.vw = vw; M.vh = vh;
    M.docH = document.documentElement.scrollHeight - vh;
    M.heroH = hero.offsetHeight;
    // la puerta: dónde está dentro del escenario fijo (el escenario no se mueve mientras dura la portada)
    var st = stage.getBoundingClientRect(), wr = doorWrap.getBoundingClientRect();
    M.dw = door.offsetWidth; M.dh = door.offsetHeight;
    M.ox = wr.left + (wr.width - M.dw) / 2 + M.dw * 0.62;
    M.oy = wr.top - st.top + M.dh * 0.46;
    // escala suficiente para que la luz de la puerta llene la pantalla (con tope, para no pesar)
    M.zoom = Math.min(7, Math.max(vw / (M.dw * 0.7), vh / (M.dw * 1.15)) * 1.15);
    M.qTop = quote ? docTop(quote) : 0;
    M.works = Array.prototype.map.call(works, function (w) { return docTop(w); });
    M.worksH = works.length ? works[0].offsetHeight : 0;
    M.sTop = docTop(stepsBox); M.sH = stepsBox.offsetHeight;
    M.steps = Array.prototype.map.call(steps, function (x) { return docTop(x); });
  }

  // Solo escribe un estilo si cambió (menos trabajo para el navegador)
  var cache = new Map();
  function set(el, prop, val) {
    var k = cache.get(el); if (!k) { k = {}; cache.set(el, k); }
    if (k[prop] === val) return; k[prop] = val;
    if (prop.charAt(0) === '-') el.style.setProperty(prop, val); else el.style[prop] = val;
  }

  function updateHero(y) {
    var vw = M.vw, vh = M.vh;
    var total = M.heroH - vh;
    var p = total > 0 ? clamp(y / total) : 0;
    hero.classList.toggle('is-past', p >= 1);

    // 1) La puerta se abre del todo
    var open = clamp(p / 0.35);
    var eased = 1 - Math.pow(1 - open, 2);
    var angle = leafAngle + eased * (88 - leafAngle);
    set(leaf, 'transform', 'rotateY(' + angle.toFixed(1) + 'deg)');
    set(door, '--glow', (0.5 + eased * 0.5).toFixed(2));
    set(doorFloor, 'transform', 'scaleY(' + (0.6 + eased * 0.6).toFixed(2) + ')');

    // 2) El texto se va
    var t = clamp((p - 0.18) / 0.22);
    set(heroText, 'opacity', (1 - t).toFixed(3));
    set(heroText, 'transform', 'translateY(' + (-50 * t).toFixed(1) + 'px)');
    set(hint, 'opacity', (1 - clamp(p / 0.06)).toFixed(3));

    // 3) Entras por la puerta (acercamiento hacia la luz, con tope)
    var z = clamp((p - 0.32) / 0.42);
    var s = 1 + Math.pow(z, 2.4) * (M.zoom - 1);
    var move = 1 - Math.pow(1 - z, 2);
    set(door, 'transform', z > 0
      ? 'translate3d(' + ((vw / 2 - M.ox) * move).toFixed(1) + 'px,' + ((vh / 2 - M.oy) * move).toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')'
      : '');
    // detrás del destello, la puerta se esconde para no dibujarla en grande
    set(door, 'visibility', p > 0.8 ? 'hidden' : 'visible');

    // 4) Destello dorado: sube al cruzar la puerta y se apaga al llegar a la próxima sección
    var fl = clamp((p - 0.6) / 0.16) * (1 - clamp((p - 0.84) / 0.14));
    set(flash, 'opacity', fl.toFixed(3));

    if (arches.length && vw > 760) {
      var at = 'translate3d(0,' + (-p * 120).toFixed(1) + 'px,0) scale(' + (1 + p * 0.15).toFixed(3) + ')';
      arches.forEach(function (a) { set(a, 'transform', at); });
    }
  }

  // La franja de palabras solo se anima mientras está en pantalla
  var marqueeBox = marquee.parentNode;
  if ('IntersectionObserver' in window && !reduce) {
    new IntersectionObserver(function (en) { marqueeBox.classList.toggle('is-on', en[0].isIntersecting); }).observe(marqueeBox);
  } else if (!reduce) { marqueeBox.classList.add('is-on'); }

  /* ---------- Otros efectos al bajar ---------- */
  var lastY = window.scrollY, lastOn = -1;
  var inView = function (top, h, y, vh) { return top + h > y - 50 && top < y + vh + 50; };

  function update() {
    var vh = M.vh, vw = M.vw, y = window.scrollY;

    // Barra de progreso
    set(progress, 'transform', 'scaleX(' + (M.docH > 0 ? Math.min(1, y / M.docH) : 0).toFixed(4) + ')');

    // Menú: fondo al bajar; se esconde al bajar y aparece al subir
    nav.classList.toggle('is-scrolled', y > 30);
    var pastHero = y > M.heroH - vh * 0.5;
    if (!menu.classList.contains('is-open')) nav.classList.toggle('is-hidden', pastHero && y > lastY + 4);
    if (y < lastY - 4 || !pastHero) nav.classList.remove('is-hidden');
    lastY = y;

    if (reduce) return;

    // La puerta solo trabaja mientras estás en la portada
    if (y < M.heroH) updateHero(y);
    else if (!hero.classList.contains('is-past')) updateHero(M.heroH);

    // Versículo: palabras que se encienden (solo cambia cuando hace falta)
    if (words.length && inView(M.qTop, 400, y, vh)) {
      var top = M.qTop - y;
      var f = clamp((vh * 0.85 - top) / (vh * 0.5));
      if (y >= M.docH - 4) f = 1; // al final de la página, todas encendidas
      var on = Math.round(f * words.length);
      if (on !== lastOn) {
        for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < on);
        lastOn = on;
      }
    }

    // Portafolio: las tarjetas se enderezan en 3D, una detrás de otra
    works.forEach(function (w, i) {
      var top = M.works[i] - y;
      if (top + M.worksH < 0 || top > vh) return;
      var stagger = vw > 760 ? i * 0.12 : 0;
      var q = clamp((vh - top) / (vh * 0.6) - stagger);
      var e = 1 - Math.pow(1 - q, 3);
      set(w, 'transform', 'rotateX(' + ((1 - e) * 30).toFixed(1) + 'deg) translate3d(0,' + ((1 - e) * 60).toFixed(1) + 'px,0) scale(' + (0.9 + e * 0.1).toFixed(3) + ')');
      set(w, 'opacity', (0.2 + e * 0.8).toFixed(2));
    });

    // Proceso: la línea se dibuja y se encienden los pasos
    if (inView(M.sTop, M.sH, y, vh)) {
      var lp = clamp((vh * 0.8 - (M.sTop - y)) / (M.sH + vh * 0.25));
      set(stepsLine, 'transform', 'scaleX(' + lp.toFixed(3) + ')');
      var desktop = vw > 1024;
      steps.forEach(function (st, i) {
        st.classList.toggle('is-on', desktop ? lp >= (i + 0.15) / steps.length : M.steps[i] - y < vh * 0.72);
      });
    }
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); }
  }
  // Volver a medir cuando cambia el tamaño de la página (giro del celular, fotos que terminan de cargar…)
  var mTimer = null;
  function remeasure() { clearTimeout(mTimer); mTimer = setTimeout(function () { measure(); fitScreens(); onScroll(); }, 120); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    // En el celular la barra del navegador cambia la altura al bajar: eso no mueve nada, solo actualiza la altura.
    if (Math.abs(window.innerWidth - M.vw) > 2 || Math.abs(window.innerHeight - M.vh) > 140) remeasure();
    else { M.vh = window.innerHeight; M.docH = document.documentElement.scrollHeight - M.vh; onScroll(); }
  });
  if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(document.body);
  window.addEventListener('load', remeasure);
  setTimeout(remeasure, 1600); // después de la entrada animada de la puerta
  measure();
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
    var mx = 0, my = 0, mPending = false;
    stage.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (mPending) return; mPending = true;
      requestAnimationFrame(function () {
        stage.style.setProperty('--mx', mx + 'px');
        stage.style.setProperty('--my', my + 'px');
        mPending = false;
      });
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
