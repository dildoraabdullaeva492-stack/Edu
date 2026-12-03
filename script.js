/* =====================================================
   EDURA — script.js
   ===================================================== */
(() => {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const img = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

  /* ---------- MA'LUMOTLAR ---------- */
  const courses = [
    { t:'Zamonaviy Web dasturlash: HTML, CSS, JS', c:'Dasturlash', l:'Boshlang\'ich', i:'photo-1498050108023-c5249f4df085', a:'Jasur Rahimov', ai:'1.jpg', h:42, n:36, p:'290', o:'450', r:'4.9' },
    { t:'Python: noldan professionalgacha',      c:'Dasturlash', l:'Mashhur',       i:'photo-1526374965328-7f61d4dc18c5', a:'Aziza Karimova', ai:'2.jpg', h:56, n:48, p:'320', o:'520', r:'4.8' },
    { t:'UI/UX Dizayn: Figma bilan loyiha',      c:'Dizayn',     l:'Yangi',         i:'photo-1561070791-2526d30994b5', a:'Madina Saidova', ai:'5.jpg', h:34, n:28, p:'260', o:'390', r:'4.9' },
    { t:'Kiberxavfsizlik asoslari va Pentest',   c:'Xavfsizlik', l:'Ilg\'or',       i:'photo-1551288049-bebda4e38f71', a:'Sardor Aliyev', ai:'4.jpg', h:64, n:52, p:'390', o:'620', r:'4.9' },
    { t:'React.js: interaktiv ilovalar yaratish',c:'Dasturlash', l:'O\'rta',        i:'photo-1516321318423-f06f85e504b3', a:'Jasur Rahimov', ai:'1.jpg', h:38, n:30, p:'310', o:'480', r:'4.8' },
    { t:'Data Science va tahlil',                c:'Biznes',     l:'O\'rta',        i:'photo-1460925895917-afdab827c52f', a:'Aziza Karimova', ai:'2.jpg', h:48, n:40, p:'340', o:'540', r:'4.7' },
    { t:'Digital Marketing va SMM strategiyasi', c:'Biznes',     l:'Boshlang\'ich', i:'photo-1531482615713-2afd69097998', a:'Dilnoza Ergasheva', ai:'6.jpg', h:26, n:22, p:'210', o:'330', r:'4.8' },
    { t:'Grafik dizayn va brending',             c:'Dizayn',     l:'Boshlang\'ich', i:'photo-1434030216411-0b793f4b4173', a:'Madina Saidova', ai:'5.jpg', h:30, n:26, p:'240', o:'370', r:'4.7' }
  ];

  const team = [
    { n:'Jasur Rahimov',   r:'Senior Frontend dasturchi', i:'1.jpg', k:'12', s:'4.9' },
    { n:'Aziza Karimova',  r:'Data Scientist · Python',   i:'2.jpg', k:'9',  s:'4.8' },
    { n:'Madina Saidova',  r:'Lead UI/UX dizayner',       i:'5.jpg', k:'7',  s:'4.9' },
    { n:'Sardor Aliyev',   r:'Kiberxavfsizlik muhandisi', i:'4.jpg', k:'6',  s:'4.9' }
  ];

  const lessons = [
    { t:'Kirish: JavaScript nima?',           d:'08:40', s:'done', tag:'1-modul · 1-dars', note:'JavaScript tilining paydo bo\'lishi, ishlash muhiti va birinchi dasturingizni yozish.', i:'photo-1498050108023-c5249f4df085' },
    { t:'O\'zgaruvchilar va ma\'lumot turlari', d:'14:10', s:'done', tag:'1-modul · 2-dars', note:'let, const, var farqlari va asosiy ma\'lumot turlari amaliy misollar bilan.', i:'photo-1555066931-4365d14bab8c' },
    { t:'Shartlar va sikllar',                d:'18:25', s:'done', tag:'2-modul · 3-dars', note:'if/else, switch hamda for va while sikllari bilan mantiqiy masalalar yechamiz.', i:'photo-1461749280684-dccba630e2f6' },
    { t:'Funksiyalar va scope',               d:'21:05', s:'now',  tag:'3-modul · 4-dars', note:'Funksiyalarning e\'lon qilinishi, parametrlar, return qiymati va o\'zgaruvchilar ko\'lamini (scope) amaliy misollar bilan o\'rganasiz.', i:'photo-1498050108023-c5249f4df085' },
    { t:'Massivlar va ob\'ektlar',            d:'24:30', s:'',     tag:'3-modul · 5-dars', note:'Ma\'lumotlar to\'plami bilan ishlash: map, filter, reduce metodlari.', i:'photo-1515879218367-8466d910aaa4' },
    { t:'DOM bilan ishlash',                  d:'26:15', s:'',     tag:'4-modul · 6-dars', note:'Sahifa elementlarini topish, o\'zgartirish va hodisalarga javob berish.', i:'photo-1516321318423-f06f85e504b3' },
    { t:'Amaliy loyiha: To-Do ilova',         d:'32:00', s:'lock', tag:'4-modul · 7-dars', note:'Barcha o\'rganganlaringizni birlashtirib, to\'liq ishlaydigan ilova yaratamiz.', i:'photo-1484417894907-623942c8ee29' }
  ];

  const arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- RENDER ---------- */
  const grid = $('#courseGrid');
  grid.innerHTML = courses.map((c, k) => `
    <article class="course" data-cat="${c.c}" data-title="${c.t.toLowerCase()} ${c.c.toLowerCase()}" style="--d:${(k % 4) * .15}s">
      <div class="course__img">
        <img src="${img(c.i, 1400)}" alt="${c.t}" loading="lazy">
        <span class="course__cat">${c.c}</span><span class="course__lvl">${c.l}</span>
      </div>
      <div class="course__body">
        <h3>${c.t}</h3>
        <div class="course__meta"><span>🕒 ${c.h} soat</span><span>📚 ${c.n} dars</span><span class="course__rate">★ ${c.r}</span></div>
        <div class="course__who"><img src="${c.ai}" alt="">${c.a}</div>
        <div class="course__foot">
          <div class="course__price">${c.p} ming<s>${c.o}</s></div>
          <span class="course__go">${arrow}</span>
        </div>
      </div>
    </article>`).join('');

  $('#teamGrid').innerHTML = team.map((m, k) => `
    <article class="mentor" style="--d:${k * .15}s">
      <img src="${m.i}" alt="${m.n}" loading="lazy">
      <div class="mentor__info">
        <h3>${m.n}</h3><p>${m.r}</p>
        <div class="mentor__stats"><span><b>${m.k}</b> yil tajriba</span><span><b>★ ${m.s}</b> reyting</span></div>
      </div>
    </article>`).join('');

  const list = $('#lessonList');
  list.innerHTML = lessons.map((l, k) => `
    <li><button class="lesson ${l.s === 'done' ? 'is-done' : ''} ${l.s === 'now' ? 'is-current' : ''}" data-i="${k}">
      <span class="lesson__n">${l.s === 'done' ? '✓' : k + 1}</span>
      <span class="lesson__t"><b>${l.t}</b><small>${l.d} daqiqa</small></span>
      ${l.s === 'lock' ? '<span class="lesson__lock">🔒</span>' : ''}
    </button></li>`).join('');

  /* ---------- PRELOADER ---------- */
  const pre = $('#preloader'), preNum = $('#preNum'), preBar = $('#preBar');
  let pv = 0;
  const tick = setInterval(() => {
    pv = Math.min(100, pv + Math.random() * 7 + 2);
    preNum.textContent = Math.floor(pv);
    preBar.style.width = pv + '%';
    if (pv >= 100) { clearInterval(tick); setTimeout(openSite, 500); }
  }, 90);

  function openSite() {
    pre.classList.add('is-done');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    setTimeout(() => pre.classList.add('is-gone'), 1700);
    $$('.hero .ring').forEach(r => r.classList.add('is-in'));
    $$('.hero [data-count]').forEach(countUp);
    $$('.hero .reveal').forEach(el => el.classList.add('is-in'));
  }

  /* ---------- NAVBAR ---------- */
  const nav = $('#nav'), prog = $('#scrollProgress');
  const links = $$('.nav__links a');
  const secs = links.map(a => $(a.getAttribute('href')));

  function onScroll() {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('is-stuck', y > 40);
    prog.style.width = (y / h * 100) + '%';
    const mid = y + innerHeight * .35;
    secs.forEach((s, i) => s && links[i].classList.toggle('is-active', mid >= s.offsetTop && mid < s.offsetTop + s.offsetHeight));
    parallax();
  }
  addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger'), navLinks = $('#navLinks');
  burger.addEventListener('click', () => { burger.classList.toggle('is-open'); navLinks.classList.toggle('is-open'); });
  links.forEach(a => a.addEventListener('click', () => { burger.classList.remove('is-open'); navLinks.classList.remove('is-open'); }));

  /* ---------- SCROLL REVEAL ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('is-in');
    $$('.ring', el).forEach(r => r.classList.add('is-in'));
    if (el.classList.contains('ring')) el.classList.add('is-in');
    $$('[data-count]', el).forEach(countUp);
    io.unobserve(el);
  }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .course, .mentor, .dash, .cta').forEach(el => io.observe(el));

  /* ---------- COUNTER ---------- */
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    const to = +el.dataset.count, suf = el.dataset.suffix || '', dur = 2600;
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * e).toLocaleString('en-US').replace(/,/g, ' ') + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- PARALLAX (silliq lerp) ---------- */
  const pEls = $$('[data-parallax]');
  const cur = new Map(pEls.map(e => [e, 0]));
  let ticking = false;
  function parallax() { if (!ticking) { ticking = true; requestAnimationFrame(loop); } }
  function loop() {
    let busy = false;
    const y = scrollY;
    pEls.forEach(el => {
      if (y > innerHeight * 1.5) return;
      const target = -y * parseFloat(el.dataset.parallax);
      const c = cur.get(el), n = c + (target - c) * .08;
      cur.set(el, n);
      el.style.translate = `0 ${n.toFixed(2)}px`;
      if (Math.abs(target - n) > .1) busy = true;
    });
    ticking = false;
    if (busy) parallax();
  }

  /* ---------- CURSOR GLOW ---------- */
  const glow = $('#cursorGlow');
  if (matchMedia('(pointer:fine)').matches) {
    let gx = 0, gy = 0, tx = 0, ty = 0;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; glow.style.opacity = 1; });
    (function g() { gx += (tx - gx) * .06; gy += (ty - gy) * .06; glow.style.left = gx + 'px'; glow.style.top = gy + 'px'; requestAnimationFrame(g); })();

    /* kartalar uchun yengil 3D tilt */
    $$('.course, .plan, .feature').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.rotate = 'none';
        card.style.perspective = '900px';
        card.style.setProperty('--rx', (-y * 4).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg');
      });
    });
  }

  /* ---------- KURS FILTER + QIDIRUV ---------- */
  const cards = $$('.course'), empty = $('#courseEmpty');
  let activeCat = 'all', query = '';
  function applyFilter() {
    let shown = 0;
    cards.forEach(c => {
      const ok = (activeCat === 'all' || c.dataset.cat === activeCat) && (!query || c.dataset.title.includes(query));
      c.classList.toggle('is-hide', !ok);
      if (ok) {
        shown++;
        c.classList.remove('is-in');
        c.style.setProperty('--d', (shown % 4) * .12 + 's');
        requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('is-in')));
      }
    });
    empty.hidden = shown > 0;
  }
  $('#courseTabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('.tab').forEach(t => t.classList.remove('is-active'));
    b.classList.add('is-active');
    activeCat = b.dataset.f; query = ''; applyFilter();
  });
  function runSearch(q) {
    query = q.trim().toLowerCase();
    const map = { web:'web', python:'python', dizayn:'dizayn', kiber:'kiber' };
    activeCat = 'all'; $$('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.f === 'all'));
    applyFilter();
    $('#courses').scrollIntoView({ behavior: 'smooth' });
  }
  $('#heroSearchBtn').addEventListener('click', () => runSearch($('#heroSearch').value));
  $('#heroSearch').addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(e.target.value); });
  $$('.hero__tags a').forEach(a => a.addEventListener('click', () => { query = a.dataset.q.toLowerCase(); activeCat = 'all'; $$('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.f === 'all')); applyFilter(); }));

  /* ---------- DARS PLEYERI ---------- */
  const screen = $('#playerScreen'), fill = $('#playerFill');
  let timer = null, pct = 0;
  function stopPlay() { clearInterval(timer); screen.classList.remove('is-playing'); }
  function startPlay() {
    screen.classList.add('is-playing');
    clearInterval(timer);
    timer = setInterval(() => {
      pct += .25; if (pct >= 100) { pct = 100; stopPlay(); }
      fill.style.width = pct + '%';
    }, 60);
  }
  screen.addEventListener('click', () => screen.classList.contains('is-playing') ? stopPlay() : startPlay());
  list.addEventListener('click', e => {
    const b = e.target.closest('.lesson'); if (!b) return;
    const l = lessons[+b.dataset.i];
    if (l.s === 'lock') { b.animate([{ transform:'translateX(0)' },{ transform:'translateX(-8px)' },{ transform:'translateX(8px)' },{ transform:'translateX(0)' }], { duration: 500 }); return; }
    $$('.lesson').forEach(x => x.classList.remove('is-current'));
    b.classList.add('is-current');
    stopPlay(); pct = 0; fill.style.width = '0';
    const im = $('#playerImg');
    im.style.opacity = 0;
    setTimeout(() => { im.src = img(l.i, 2400); im.style.opacity = 1; }, 400);
    $('#playerTitle').textContent = l.t;
    $('#playerTag').textContent = l.tag;
    $('#playerNote').textContent = l.note;
  });

  /* ---------- NARX SWITCH ---------- */
  $('#billSwitch').addEventListener('click', e => {
    const s = e.target.closest('span[data-m]'); if (!s) return;
    $$('#billSwitch span').forEach(x => x.classList.remove('is-on'));
    s.classList.add('is-on');
    $$('.price b[data-month]').forEach(b => {
      const from = +b.textContent, to = +b.dataset[s.dataset.m], t0 = performance.now();
      (function st(t) {
        const p = Math.min(1, (t - t0) / 900), e2 = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(from + (to - from) * e2);
        if (p < 1) requestAnimationFrame(st);
      })(t0);
    });
  });

  /* ---------- FAQ ---------- */
  $$('.faq__item').forEach(it => {
    it.querySelector('.faq__q').addEventListener('click', () => {
      const open = it.classList.contains('is-open');
      $$('.faq__item').forEach(x => x.classList.remove('is-open'));
      if (!open) it.classList.add('is-open');
    });
  });

  /* ---------- RASM XATOSI: chiroyli zaxira ---------- */
  document.addEventListener('error', e => {
    const t = e.target;
    if (t.tagName === 'IMG') { t.style.background = 'linear-gradient(135deg,#2a2370,#0c1226)'; t.removeAttribute('src'); }
  }, true);

  onScroll();
})();