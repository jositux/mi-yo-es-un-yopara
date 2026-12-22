'use client';

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Movimiento común a todo el sitio (rediseño v2):
 *  - scroll suave con Lenis (una sola instancia), solo con mouse: en pantallas táctiles manda el scroll nativo,
 *  - apariciones al entrar en pantalla (.rv, .stg, .mask, .blk, .unveil, .reel-pin) con red de seguridad,
 *  - texto que se enciende palabra por palabra con el scroll ([data-scrub]),
 *  - logo del menú teñido sobre el papel en las páginas internas.
 * Los efectos propios de la home viven en components/home/effects y se enganchan con addFrameHook.
 * Con "reducir movimiento" no se crea Lenis ni corre ningún efecto ligado al scroll.
 */

type Hook = () => void;
declare global {
  interface Window {
    __lenis?: Lenis | null;
    __frameHooks?: Set<Hook>;
  }
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Desplazamiento suave a una posición (pasa por Lenis si está activo). */
export function smoothTo(y: number, duration = 1.6) {
  const l = window.__lenis;
  if (l) l.scrollTo(y, { duration });
  else window.scrollTo({ top: y, behavior: reduced() ? 'auto' : 'smooth' });
}

/** Registra una función que corre en cada cuadro de scroll (y al cambiar el tamaño). */
export function addFrameHook(fn: Hook) {
  (window.__frameHooks ??= new Set()).add(fn);
  return () => {
    window.__frameHooks?.delete(fn);
  };
}

export function lenisResize() {
  window.__lenis?.resize();
}

const touch = () => window.matchMedia('(hover: none) and (pointer: coarse)').matches;

const TARGETS = '.rv, .stg, .mask, .unveil, .blk, .reel-pin';
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Motion() {
  const pathname = usePathname();

  // Lenis y el bucle de cuadros: una sola vez para todo el sitio
  useEffect(() => {
    if (!reduced() && !touch() && !window.__lenis) window.__lenis = new Lenis({ autoRaf: true, anchors: false });
    let raf = 0;
    const tick = () => {
      raf = 0;
      window.__frameHooks?.forEach((fn) => fn());
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  // Por página: apariciones, texto que se enciende y tono del menú
  useEffect(() => {
    const still = reduced();
    const lenis = window.__lenis;
    if (lenis) {
      if (!location.hash) lenis.scrollTo(0, { immediate: true, force: true });
      lenis.resize();
      lenis.start();
    } else if (!location.hash) window.scrollTo(0, 0);

    document.querySelectorAll<HTMLElement>('.rv').forEach((el) => {
      const sib = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains('rv'));
      el.style.setProperty('--i', String(sib.indexOf(el)));
    });
    document.querySelectorAll<HTMLElement>('.stg').forEach((g) =>
      Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(Math.min(i, 14)))),
    );
    if (!still) document.querySelectorAll('.blk').forEach((b) => b.classList.add('pre-draw'));

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    const all = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.classList.contains('reel-pin'));
    all.forEach((el) => io.observe(el));
    let pending = [...all];

    const scrubs = still
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>('[data-scrub]')).map((el) => ({
          el,
          items: Array.from(el.querySelectorAll<HTMLElement>('.sw2, .thumb')),
        }));
    if (still) document.querySelectorAll<HTMLElement>('[data-scrub] .sw2').forEach((w) => (w.style.opacity = '1'));

    const nav = document.querySelector('.nav');
    const sheet = document.querySelector('.sheet');
    const coverFig = document.querySelector<HTMLElement>('.cover-fig');
    const timeline = document.querySelector<HTMLElement>('.time');
    const oneCol = matchMedia('(max-width: 900px)');

    const frame = () => {
      const vh = innerHeight;
      // Red de seguridad: lo que ya quedó arriba por un salto de scroll se muestra aunque el observador no lo haya visto
      if (pending.length)
        pending = pending.filter((el) => {
          if (el.classList.contains('in')) return false;
          const t = el.getBoundingClientRect().top;
          const atEnd = scrollY >= document.documentElement.scrollHeight - vh - 2;
          if (t < vh * 0.85 || (atEnd && t < vh)) {
            el.classList.add('in');
            return false;
          }
          return true;
        });
      if (nav && sheet) nav.classList.toggle('on-light', sheet.getBoundingClientRect().bottom > 60);
      // Línea de tiempo (Sponsors): se rellena y marca cada hito al pasar por el 60 % de la pantalla
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        timeline.style.setProperty('--p', still ? '1' : clamp01((vh * 0.6 - r.top) / r.height).toFixed(4));
        timeline.querySelectorAll('li').forEach((li) => li.classList.toggle('on', still || li.getBoundingClientRect().top < vh * 0.6));
      }
      if (still) return;
      // Parallax del afiche de portada: solo con dos columnas y sin pasar el borde inferior de la portada
      if (coverFig && scrollY < vh * 1.5) {
        if (oneCol.matches) coverFig.style.transform = '';
        else {
          const cover = coverFig.parentElement!;
          const room = Math.max(0, cover.offsetTop + cover.offsetHeight - (coverFig.offsetTop + coverFig.offsetHeight) - 24);
          coverFig.style.transform = `translate3d(0, ${Math.min(scrollY * 0.12, room).toFixed(1)}px, 0)`;
        }
      }
      scrubs.forEach(({ el, items }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 1.5) return;
        const p = clamp01((vh * 0.88 - r.top) / (vh * 0.43 + r.height));
        const n = items.length;
        const soft = 4;
        items.forEach((w, i) => {
          const v = clamp01((p * (n + soft) - i) / soft);
          if (w.classList.contains('thumb')) w.style.scale = easeOut(v).toFixed(3);
          else w.style.opacity = (0.14 + 0.86 * v).toFixed(3);
        });
      });
    };
    const off = addFrameHook(frame);
    frame();
    const late = window.setTimeout(() => {
      lenis?.resize();
      frame();
    }, 600);

    return () => {
      off();
      io.disconnect();
      window.clearTimeout(late);
    };
  }, [pathname]);

  return null;
}
