(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tema terang/gelap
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

// ===============================
// PRELOADER PORTFOLIO
// ===============================

(function () {
  var root = document.documentElement;

  // Buat elemen loading melalui JavaScript
  var loader = document.createElement('div');
  loader.id = 'preloader';

  loader.innerHTML = `
    <div class="loader-content">
      <h1>TEGAR<span>.</span></h1>
      <p>PORTFOLIO • WEB DEVELOPER</p>
      <div class="loader-bar">
        <div class="loader-progress"></div>
      </div>
      <small>Preparing your experience...</small>
    </div>
  `;

  document.body.appendChild(loader);

  // Styling langsung dari JavaScript
  var style = document.createElement('style');

  style.textContent = `
    #preloader {
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 1;
      visibility: visible;
      transition: opacity .5s ease, visibility .5s ease;
    }

    #preloader.hide {
      opacity: 0;
      visibility: hidden;
    }

    .loader-content {
      width: 220px;
      text-align: center;
      font-family: inherit;
    }

    .loader-content h1 {
      font-size: 38px;
      letter-spacing: 3px;
      margin: 0;
      color: #111827;
    }

    .loader-content h1 span {
      color: #2563eb;
    }

    .loader-content p {
      font-size: 10px;
      letter-spacing: 2px;
      margin: 8px 0 25px;
      color: #64748b;
    }

    .loader-bar {
      width: 100%;
      height: 3px;
      background: #e5e7eb;
      overflow: hidden;
      border-radius: 10px;
    }

    .loader-progress {
      width: 40%;
      height: 100%;
      background: #2563eb;
      animation: loaderMove 1.2s ease-in-out infinite;
    }

    .loader-content small {
      display: block;
      margin-top: 12px;
      font-size: 11px;
      color: #94a3b8;
    }

    @keyframes loaderMove {
      from { transform: translateX(-110%); }
      to { transform: translateX(260%); }
    }

    @media (prefers-reduced-motion: reduce) {
      #preloader, .loader-progress {
        animation: none;
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);

  // Hilangkan loading setelah halaman selesai dimuat
  // Hilangkan loading setelah minimal 2,5 detik
var startTime = Date.now();
var minLoading = 2500;

function hideLoader() {
  var elapsed = Date.now() - startTime;
  var remaining = Math.max(0, minLoading - elapsed);

  setTimeout(function () {
    loader.classList.add('hide');

    setTimeout(function () {
      loader.remove();
      style.remove();
    }, 600);

  }, remaining);
}

if (document.readyState === 'complete') {
  hideLoader();
} else {
  window.addEventListener('load', hideLoader, { once: true });
}
})();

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
