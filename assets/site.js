// Küçük etkileşimler. Betik çalışmazsa bütün metinler, bağlantılar ve menü yine kullanılabilir.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Eski sitenin tek sayfalık bağlantıları
  if (location.pathname === '/') {
    if (location.hash === '#hikayem') location.replace('/yolculugum/');
    if (location.hash === '#gayrimenkul') history.replaceState(null, '', '/');
  }

  // Menü: <dialog> odağı içeride tutar, Escape ile kapanır, odağı düğmeye geri verir.
  const menu = $('#menu'), burger = $('.burger');
  if (menu?.showModal && burger) {
    burger.addEventListener('click', () => { menu.showModal(); burger.setAttribute('aria-expanded', 'true'); });
    menu.addEventListener('close', () => burger.setAttribute('aria-expanded', 'false'));
    $('.close', menu).addEventListener('click', () => menu.close());
    $$('a', menu).forEach((a) => a.addEventListener('click', () => menu.close()));
    matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && menu.open && menu.close());
  }

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = 'IntersectionObserver' in window;

  // Kaydırınca beliren bölümler. Yalnızca ekranın altında kalanlar gizlenir;
  // betik yüklenmezse ya da hareket istenmiyorsa her şey baştan görünür.
  if (seen && !calm) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.classList.replace('wait', 'seen');
      e.target.classList.remove('hold');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -12%' });
    $$('[data-r]').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el); } });
    $$('[data-pan]').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('hold'); io.observe(el); } });
  }

  // Eleme sahnesi: okunan cümleye göre konteynerler azalır
  const sift = $('[data-sift]');
  if (sift && seen) {
    const beats = $$('li', sift);
    const go = (n) => { sift.dataset.state = n; beats.forEach((b, i) => b.classList.toggle('on', i === n)); };
    sift.classList.add('live');
    go(0);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && go(beats.indexOf(e.target))), { rootMargin: '-55% 0px -44%' });
    beats.forEach((b) => io.observe(b));
  }

  // Proje sekmeleri: görünen projeyi işaretler
  const tabs = $('[data-tabs]');
  if (tabs && seen) {
    const ul = $('ul', tabs), links = $$('a', tabs), pans = $$('[data-pan]');
    const pill = document.createElement('span');
    pill.className = 'pill';
    let now = -1;
    const mark = (n) => {
      now = n;
      links.forEach((a, i) => (i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      const a = links[n];
      pill.style.width = `${a.offsetWidth}px`;
      pill.style.transform = `translateX(${a.parentElement.offsetLeft}px)`;
      ul.scrollTo({ left: a.parentElement.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    };
    links[0].before(pill);
    mark(0);
    // Paneller üst üste bindiği için konum, aralarındaki sabit işaretlerden okunur.
    const marks = pans.map((p) => p.previousElementSibling);
    let due = false;
    const read = () => {
      due = false;
      const line = innerHeight * 0.45;
      const n = Math.max(0, marks.findLastIndex((m) => m.getBoundingClientRect().top < line));
      if (n !== now) mark(n);
    };
    addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(read); } }, { passive: true });
    addEventListener('resize', () => mark(Math.max(now, 0)));
    document.fonts?.ready.then(() => mark(Math.max(now, 0)));
    read();
    links.forEach((a, i) => a.addEventListener('click', (e) => {
      e.preventDefault();
      history.pushState(null, '', a.hash);
      marks[i].scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    }));
    // Klavyeyle geri dönüldüğünde alttaki panel örtülü kalmasın
    pans.forEach((p, i) => p.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) marks[i].scrollIntoView(); }));
  }

  // Görseller imleci hafifçe izler (yalnızca fare, hareket azaltılmamışsa)
  if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('[data-tilt]').forEach((el) => {
      const m = el.firstElementChild;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        m.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * -16}px, ${((e.clientY - r.top) / r.height - 0.5) * -16}px) scale(1.02)`;
      });
      el.addEventListener('pointerleave', () => { m.style.transform = ''; });
    });
  }

  // Yolculuk: okunan bölümü işaretle
  const guide = $('[data-guide]');
  if (guide && 'IntersectionObserver' in window) {
    const links = $$('a', guide);
    const mark = (id) => links.forEach((a) => (a.hash === `#${id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && mark(e.target.id)), { rootMargin: '-25% 0px -65%' });
    links.forEach((a) => { const el = document.getElementById(a.hash.slice(1)); if (el) io.observe(el); });
    mark(links[0].hash.slice(1));
  }

  // Film: kaynak ancak oynat düğmesine basılınca bağlanır
  const film = $('[data-film]');
  if (film) {
    const v = $('video', film), poster = $('.poster', film), err = $('.film-err', film), plays = $$('[data-play]');
    const fail = () => {
      v.hidden = true; poster.hidden = false; err.hidden = false;
      plays.forEach((b) => { b.hidden = true; });
    };
    const play = () => {
      if (!v.src) { v.src = film.dataset.film; v.controls = true; }
      poster.hidden = true; v.hidden = false; err.hidden = true;
      film.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
      v.focus({ preventScroll: true });
      v.play().catch((e) => { if (e.name === 'NotSupportedError') fail(); });
    };
    v.addEventListener('error', () => v.getAttribute('src') && fail());
    plays.forEach((b) => { b.hidden = false; b.addEventListener('click', play); });
    addEventListener('pagehide', () => v.pause());
  }

  // Adresi kopyala
  $$('[data-copy]').forEach((b) => {
    const out = b.parentElement.querySelector('.copied');
    b.hidden = false;
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        out.textContent = b.dataset.done;
      } catch {
        getSelection().selectAllChildren(b.parentElement.querySelector('.mail'));
        out.textContent = b.dataset.fail;
      }
      clearTimeout(b.t);
      b.t = setTimeout(() => { out.textContent = ''; }, 6000);
    });
  });
})();
