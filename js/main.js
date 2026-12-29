var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- scroll progress ---- */
(function () {
  var prog = document.getElementById('progress');
  if (!prog) return;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- typewriter name ---- */
(function () {
  var stage = document.getElementById('nameStage');
  if (!stage) return;
  var NAME = 'Maximilian Van Zandt';
  var after = ['lede', 'sf', 'hm'];
  function reveal() {
    after.forEach(function (id, n) {
      var el = document.getElementById(id);
      if (el) setTimeout(function () { el.classList.add('on'); }, 180 * n + 120);
    });
  }
  if (RM) {
    document.getElementById('t1').textContent = 'Maximilian ';
    document.getElementById('t2').textContent = 'Van Zandt';
    after.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.add('on');
    });
    return;
  }
  var t1 = document.getElementById('t1');
  var t2 = document.getElementById('t2');
  var SPLIT = NAME.indexOf('Van');
  var car = document.createElement('i');
  car.className = 'caret';
  stage.appendChild(car);
  var i = 0;
  var tmr = setInterval(function () {
    i++;
    t1.textContent = NAME.slice(0, Math.min(i, SPLIT));
    t2.textContent = i > SPLIT ? NAME.slice(SPLIT, i) : '';
    if (i >= NAME.length) {
      clearInterval(tmr);
      car.classList.add('fade');
      reveal();
    }
  }, 62);
})();

/* ---- hero densities ---- */
(function () {
  var plot = document.getElementById('plot');
  if (!plot) return;
  var BASE = 180, TOP = 34, L = 20, R = 540;
  function dens(x, mu, sd) { var z = (x - mu) / sd; return Math.exp(-0.5 * z * z); }
  function pth(mu, sd, close) {
    var d = '';
    for (var x = L; x <= R; x += 2) {
      d += (d === '' ? 'M' : 'L') + x + ' ' + (BASE - (BASE - TOP) * dens(x, mu, sd)).toFixed(2);
    }
    if (close) d += 'L' + R + ' ' + BASE + 'L' + L + ' ' + BASE + 'Z';
    return d;
  }
  function peak(mu, sd) { return BASE - (BASE - TOP) * dens(mu, mu, sd); }
  function set(id, attrs) {
    var el = document.getElementById(id);
    if (!el) return;
    for (var k in attrs) el.setAttribute(k, attrs[k]);
  }
  set('c1', { d: pth(215, 62, false) });
  set('c2', { d: pth(330, 62, false) });
  set('f1', { d: pth(215, 62, true) });
  set('f2', { d: pth(330, 62, true) });
  set('m1', { x1: 215, x2: 215, y1: peak(215, 62), y2: BASE });
  set('m2', { x1: 330, x2: 330, y1: peak(330, 62), y2: BASE });

  var runs = 0;
  function draw() {
    if (RM || runs >= 3) return;
    runs++;
    [['c1', 0], ['c2', 240]].forEach(function (p) {
      var el = document.getElementById(p[0]);
      var len = el.getTotalLength();
      el.style.transition = 'none';
      el.style.strokeDasharray = len;
      el.style.strokeDashoffset = len;
      el.getBoundingClientRect();
      el.style.transition = 'stroke-dashoffset 1100ms cubic-bezier(.22,.61,.36,1) ' + p[1] + 'ms';
      el.style.strokeDashoffset = '0';
    });
  }
  new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) draw(); });
  }, { threshold: 0.5 }).observe(plot);
})();

/* ---- drawn rules on group headings ---- */
(function () {
  var heads = document.querySelectorAll('.group-head');
  if (!heads.length) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  heads.forEach(function (h) { io.observe(h); });
})();

/* ---- About carousel ---- */
(function () {
  var root = document.querySelector('[data-carousel]');
  if (!root) return;
  var slides = [].slice.call(root.querySelectorAll('.slide'));
  var dw = root.querySelector('.dots');
  if (slides.length < 2) return;
  var i = 0;
  var dots = slides.map(function (_, n) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Photo ' + (n + 1) + ' of ' + slides.length);
    b.addEventListener('click', function () { set(n); });
    dw.appendChild(b);
    return b;
  });
  function set(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); });
    var ahead = slides[(i + 1) % slides.length];
    if (ahead && ahead.loading === 'lazy') ahead.loading = 'eager';
  }
  root.querySelector('.prev').addEventListener('click', function () { set(i - 1); });
  root.querySelector('.next').addEventListener('click', function () { set(i + 1); });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') set(i - 1);
    if (e.key === 'ArrowRight') set(i + 1);
  });
  var x0 = null, fr = root.querySelector('.carousel-frame');
  fr.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  fr.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 45) set(d < 0 ? i + 1 : i - 1);
    x0 = null;
  }, { passive: true });
  set(0);
})();
