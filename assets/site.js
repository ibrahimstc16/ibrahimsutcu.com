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

  // Dört adım: metin akışını sekmelere çevirir
  const steps = $('[data-steps]');
  if (steps) {
    const panels = $$('.step', steps);
    const list = document.createElement('div');
    list.className = 'tabs';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', steps.dataset.label);
    const tabs = panels.map((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.id = `tab-${i + 1}`; b.textContent = p.dataset.name;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', p.id);
      p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id); p.tabIndex = 0;
      list.append(b);
      return b;
    });
    const show = (n, focus) => {
      const i = (n + panels.length) % panels.length;
      panels.forEach((p, k) => p.classList.toggle('on', k === i));
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', (e) => {
        const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: panels.length - 1 }[e.key];
        if (to !== undefined) { e.preventDefault(); show(to, true); }
      });
    });
    panels.slice(0, -1).forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ghost'; b.textContent = `${steps.dataset.next}: ${panels[i + 1].dataset.name}`;
      b.addEventListener('click', () => { show(i + 1, true); });
      $('.step-text', p).append(b);
    });
    steps.before(list);
    steps.classList.add('live');
    const fromHash = () => { const i = panels.findIndex((p) => `#${p.id}` === location.hash); if (i >= 0) show(i); return i >= 0; };
    if (!fromHash()) show(0);
    addEventListener('hashchange', fromHash);
  }

  // Proje dizini: üzerine gelinen ya da odaklanan satırın görseli
  $$('[data-index]').forEach((ul) => {
    const on = (e) => {
      const li = e.target.closest('li');
      if (!li || !e.target.closest('a')) return;
      $$('li', ul).forEach((x) => x.classList.toggle('on', x === li));
    };
    ul.addEventListener('pointerover', on);
    ul.addEventListener('focusin', on);
  });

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
      film.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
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
