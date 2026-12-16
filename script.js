(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tema terang/gelap
var btn = document.getElementById('theme');

// Default selalu Light Mode jika belum ada preferensi tersimpan
try {
  var saved = localStorage.getItem('theme');

  if (saved) {
    root.setAttribute('data-theme', saved);
  } else {
    root.setAttribute('data-theme', 'light');
  }
} catch (e) {
  root.setAttribute('data-theme', 'light');
}

btn.addEventListener('click', function () {
  var cur = root.getAttribute('data-theme') || 'light';
  var next = cur === 'dark' ? 'light' : 'dark';

  root.setAttribute('data-theme', next);

  try {
    localStorage.setItem('theme', next);
  } catch (e) {}
});

  // Foto hero: ketuk untuk ganti di layar sentuh
  var photo = document.getElementById('photo');
  photo.addEventListener('click', function () { photo.classList.toggle('swap'); });
  photo.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); photo.classList.toggle('swap'); } });

  // Teks peran yang mengetik sendiri
  var words = ['Junior Frontend & Web Developer', 'Web Developer: PHP dan MySQL', 'UI Designer di Figma', 'Juara Harapan 1 LKS Jakarta Utara'];
  var el = document.getElementById('rotator'), w = 0, c = 0, del = false;
  function type() {
    var t = words[w];
    c += del ? -1 : 1;
    el.textContent = t.slice(0, c);
    var wait = del ? 35 : 70;
    if (!del && c === t.length) { del = true; wait = 1800; }
    else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
    setTimeout(type, wait);
  }
  if (!reduce) setTimeout(function () { del = true; c = words[0].length; type(); }, 2200);

  // Progress scroll dan menu aktif
  var bar = document.getElementById('progress');
  addEventListener('scroll', function () {
    var h = root.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
  }, { passive: true });
  var links = document.querySelectorAll('.nav nav a');
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

  // Muncul halus saat di-scroll
  var targets = document.querySelectorAll('h2,.timeline li,.proj,.skills > div,.cert,.contact li');
  targets.forEach(function (t, i) { t.classList.add('rv'); t.style.transitionDelay = (i % 4) * 60 + 'ms'; });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  targets.forEach(function (t) { io.observe(t); });

  // Lightbox sertifikat
  var box = document.getElementById('lightbox');
  document.querySelectorAll('.cert').forEach(function (b) {
    b.addEventListener('click', function () {
      document.getElementById('lbimg').src = b.dataset.img;
      document.getElementById('lbimg').alt = 'Sertifikat ' + b.dataset.title;
      document.getElementById('lbcap').textContent = b.dataset.title;
      document.getElementById('lbpdf').href = b.dataset.pdf;
      box.showModal();
    });
  });
  document.getElementById('close').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
})();
