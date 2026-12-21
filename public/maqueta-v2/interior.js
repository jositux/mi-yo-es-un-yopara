// Maqueta v2 · Comportamiento común de las páginas internas (Prensa, Sponsors).
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));

  // Scroll suave con Lenis (respeta "reducir movimiento" por su cuenta)
  const lenis = typeof Lenis === 'function' ? new Lenis({ autoRaf: true, anchors: false }) : null;
  window.lenis = lenis;
  addEventListener('load', () => lenis && lenis.resize());

  // Partir texto en palabras sin tocar el contenido: espacios y etiquetas internas se conservan
  const splitWords = (el, cls) => {
    const out = [];
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(t); return; }
          const w = document.createElement('span'); w.className = cls;
          if (cls === 'w') { const inner = document.createElement('span'); inner.textContent = t; w.append(inner); } else w.textContent = t;
          frag.append(w); out.push(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el); return out;
  };
  document.querySelectorAll('.mask').forEach((el) => splitWords(el, 'w').forEach((w, i) => w.firstChild.style.setProperty('--i', i)));
  document.querySelectorAll('.rv').forEach((el) => { const sib = [...el.parentNode.children].filter((c) => c.classList.contains('rv')); el.style.setProperty('--i', sib.indexOf(el)); });
  document.querySelectorAll('.stg').forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 14))));
  if (!still) document.querySelectorAll('.blk').forEach((b) => b.classList.add('pre-draw'));

  // Apariciones al entrar en pantalla
  const targets = '.rv, .stg, .mask, .unveil, .blk';
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll(targets).forEach((el) => io.observe(el));
  let pending = [...document.querySelectorAll(targets)];

  // Menú: logo teñido sobre el papel, blanco sobre el pie oscuro
  const nav = document.querySelector('.nav');
  const foot = document.querySelector('.sfoot');
  const page = document.querySelector('.page');

  // Efectos por cuadro
  const scrubs = still ? [] : [...document.querySelectorAll('[data-scrub]')].map((el) => ({ el, items: splitWords(el, 'sw2') }));
  const coverFig = document.querySelector('.cover-fig');
  const oneCol = matchMedia('(max-width: 900px)');
  const timeline = document.querySelector('.time');
  const frame = () => {
    const vh = innerHeight;
    // Red de seguridad para saltos largos de scroll
    if (pending.length) pending = pending.filter((el) => {
      if (el.classList.contains('in')) return false;
      const t = el.getBoundingClientRect().top, atEnd = scrollY >= document.documentElement.scrollHeight - vh - 2;
      if (t < vh * .85 || (atEnd && t < vh)) { el.classList.add('in'); return false; }
      return true;
    });
    nav.classList.toggle('on-light', page.getBoundingClientRect().bottom > 60);
    if (still) return;
    scrubs.forEach(({ el, items }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 1.5) return;
      const p = clamp01((vh * .88 - r.top) / (vh * .43 + r.height)), n = items.length, soft = 4;
      items.forEach((w, i) => { w.style.opacity = (.14 + .86 * clamp01((p * (n + soft) - i) / soft)).toFixed(3); });
    });
    // Parallax del afiche de portada: solo con dos columnas (en una columna empujaría el afiche sobre el bloque siguiente),
    // y nunca más allá del borde inferior de la portada
    if (coverFig && scrollY < vh * 1.5) {
      if (oneCol.matches) coverFig.style.transform = '';
      else {
        const cover = coverFig.parentElement;
        const room = Math.max(0, cover.offsetTop + cover.offsetHeight - (coverFig.offsetTop + coverFig.offsetHeight) - 24);
        coverFig.style.transform = `translate3d(0, ${Math.min(scrollY * .12, room).toFixed(1)}px, 0)`;
      }
    }
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      timeline.style.setProperty('--p', clamp01((vh * .6 - r.top) / r.height).toFixed(4));
      timeline.querySelectorAll('li').forEach((li) => li.classList.toggle('on', li.getBoundingClientRect().top < vh * .6));
    }
  };
  let raf = 0;
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; frame(); }); }, { passive: true });
  addEventListener('resize', frame);
  window.fx = frame;
  frame();

  // Teaser que se reproduce en el mismo lugar
  document.querySelectorAll('button.screen').forEach((b) => b.addEventListener('click', () => {
    const box = document.createElement('div'); box.className = 'screen is-playing';
    const v = document.createElement('video');
    Object.assign(v, { src: b.dataset.src, poster: b.dataset.poster, title: 'Mi yo es un yopará — Teaser', controls: true, autoplay: true, playsInline: true, disablePictureInPicture: true });
    v.setAttribute('controlsList', 'nodownload noremoteplayback');
    box.append(v); b.replaceWith(box); v.play().catch(() => {});
    new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused) v.pause(); }, { threshold: .25 }).observe(v);
  }));

  // Fotogramas: contador, flechas, arrastre y teclado (misma lógica que Slider.tsx)
  document.querySelectorAll('.sl').forEach((sl) => {
    const track = sl.querySelector('.sl-track'), items = [...track.children];
    const [prev, next] = sl.querySelectorAll('.sl-nav button'), count = sl.querySelector('.sl-count b');
    const update = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0, step = items[0].offsetWidth + gap;
      const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
      const first = Math.min(items.length, Math.round(track.scrollLeft / step) + 1), last = Math.min(items.length, first + perView - 1);
      count.textContent = first === last ? first : `${first}–${last}`;
      prev.disabled = track.scrollLeft < 8; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
      items.forEach((it, i) => it.classList.toggle('off', i + 1 < first || i + 1 > last));
    };
    const move = (d) => track.scrollBy({ left: d * track.clientWidth * .9, behavior: still ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); });
    track.addEventListener('scroll', update, { passive: true }); addEventListener('resize', update);
    const d = { down: false, x: 0, left: 0, moved: false };
    track.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') Object.assign(d, { down: true, x: e.clientX, left: track.scrollLeft, moved: false }); });
    track.addEventListener('pointermove', (e) => { if (!d.down) return; const dx = e.clientX - d.x; if (!d.moved && Math.abs(dx) > 5) { d.moved = true; track.classList.add('is-drag'); } if (d.moved) track.scrollLeft = d.left - dx; });
    const up = () => { d.down = false; track.classList.remove('is-drag'); };
    track.addEventListener('pointerup', up); track.addEventListener('pointerleave', up);
    track.addEventListener('click', (e) => { if (d.moved) { e.preventDefault(); e.stopPropagation(); d.moved = false; } }, true);
    track.addEventListener('dragstart', (e) => e.preventDefault());
    update();
  });

  // Lightbox para afiches y fotogramas
  const L = JSON.parse(document.body.dataset.lbLabels || '{}');
  const shots = [...document.querySelectorAll('[data-lb]')];
  if (shots.length) {
    const lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    const arrow = (p) => `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    lb.innerHTML = `<img alt=""><p></p><button type="button" class="x" aria-label="${L.close}">${arrow('M5 5l10 10M15 5L5 15')}</button><button type="button" class="pv" aria-label="${L.prev}">${arrow('M12.5 4.5 7 10l5.5 5.5')}</button><button type="button" class="nx" aria-label="${L.next}">${arrow('M7.5 4.5 13 10l-5.5 5.5')}</button>`;
    document.body.append(lb);
    const img = lb.querySelector('img'), cap = lb.querySelector('p');
    let at = 0, back = null;
    const show = (i) => { at = (i + shots.length) % shots.length; const a = shots[at]; img.src = a.href; img.alt = a.dataset.cap; cap.textContent = a.dataset.cap; };
    const close = () => { lb.classList.remove('open'); lenis && lenis.start(); back && back.focus(); };
    shots.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); back = a; show(i); lb.classList.add('open'); lenis && lenis.stop(); lb.querySelector('.x').focus(); }));
    lb.querySelector('.x').addEventListener('click', close);
    lb.querySelector('.pv').addEventListener('click', () => show(at - 1));
    lb.querySelector('.nx').addEventListener('click', () => show(at + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    addEventListener('keydown', (e) => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  }
})();
