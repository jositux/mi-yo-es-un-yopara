'use client';

import { useEffect } from 'react';
import { addFrameHook, lenisResize } from '@/components/effects/Motion';
import type { FxContext } from './context';
import { setupFaq } from './faq';
import { setupParallax } from './parallax';
import { setupReel } from './reel';
import { setupTeaser } from './teaser';

const NAV_Y = 40; // altura del logo del menú

/**
 * Efectos de la home, ligados al scroll. Cada uno vive en su archivo (teaser, reel, parallax, faq);
 * acá se arman, se llaman en cada cuadro y se limpian al salir de la página.
 * Con "reducir movimiento" no hay miniatura que vuela, reproducción automática, anclaje ni parallax.
 */
export default function HomeFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.home');
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const onCleanup = (fn: () => void) => void cleanups.push(fn);

    const ctx: FxContext = {
      root,
      still: matchMedia('(prefers-reduced-motion: reduce)').matches,
      flow: matchMedia('(max-width: 900px), (pointer: coarse)'),
      $: (s) => root.querySelector(s)!,
      listen: (type, fn, options) => {
        addEventListener(type, fn, options);
        onCleanup(() => removeEventListener(type, fn, options));
      },
      onCleanup,
      relayout: () => {
        reel.measure();
        lenisResize();
        frame();
      },
    };

    const teaser = setupTeaser(ctx);
    const reel = setupReel(ctx);
    const parallax = setupParallax(ctx);

    // Logo del menú: blanco sobre lo oscuro y teñido sobre el papel
    const nav = document.querySelector<HTMLElement>('.nav');
    const darkSections = Array.from(root.querySelectorAll<HTMLElement>('.open, .tz, .divider, .credits'));
    const navTone = () => {
      const dark =
        teaser.covers(NAV_Y) ||
        +document.documentElement.style.getPropertyValue('--dk') > 0.55 ||
        darkSections.some((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= NAV_Y && r.bottom >= NAV_Y;
        });
      nav?.classList.toggle('on-light', !dark);
    };

    const frame = () => {
      teaser.frame();
      reel.frame();
      parallax.frame();
      navTone();
    };

    onCleanup(addFrameHook(frame));
    ctx.listen('resize', ctx.relayout);
    ctx.relayout();
    // Las imágenes y fuentes pueden cambiar las medidas al terminar de cargar
    const late = window.setTimeout(ctx.relayout, 800);
    onCleanup(() => window.clearTimeout(late));
    if (document.readyState !== 'complete') ctx.listen('load', ctx.relayout, { once: true });
    setupFaq(ctx);

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
