'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type Item = { src: string; cap: string };

const Arrow = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Abre cualquier <a data-lb data-cap="..."> de la página en un visor a pantalla completa.
 * Flechas / swipe para navegar, Esc o clic afuera para cerrar, clic en la imagen para ampliar.
 * Mientras está abierto se detiene el scroll suave y el foco vuelve al enlace al cerrar.
 */
export default function Lightbox({ labels }: { labels: { close: string; prev: string; next: string } }) {
  const [items, setItems] = useState<Item[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const touchX = useRef<number | null>(null);
  const back = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');

  const pointAt = (e: React.MouseEvent<HTMLImageElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    return `${Math.min(100, Math.max(0, x))}% ${Math.min(100, Math.max(0, y))}%`;
  };

  useEffect(() => setZoom(false), [index]);

  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-lb]'));
    setItems(links.map((a) => ({ src: a.getAttribute('href') || '', cap: a.dataset.cap || '' })));
    const handlers = links.map((a, i) => {
      const h = (e: MouseEvent) => {
        e.preventDefault();
        back.current = a;
        setIndex(i);
      };
      a.addEventListener('click', h);
      return () => a.removeEventListener('click', h);
    });
    return () => handlers.forEach((off) => off());
  }, []);

  const open = index !== null;
  const close = useCallback(() => {
    setShown(false);
    window.setTimeout(() => setIndex(null), 450);
  }, []);
  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setShown(true));
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoom) setZoom(false);
        else close();
      }
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open, go, zoom, close]);

  useEffect(() => {
    if (index === null) back.current?.focus();
  }, [index]);

  if (!open || !items[index!]) return null;
  const it = items[index!];

  return (
    <div
      className={shown ? 'lb is-open' : 'lb'}
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && close()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <img
        src={it.src}
        alt={it.cap}
        className={zoom ? 'is-zoom' : undefined}
        style={{ transformOrigin: origin }}
        onClick={(e) => {
          setOrigin(pointAt(e));
          setZoom((z) => !z);
        }}
        onMouseMove={(e) => zoom && setOrigin(`${(e.clientX / window.innerWidth) * 100}% ${(e.clientY / window.innerHeight) * 100}%`)}
        draggable={false}
      />
      <p>
        {it.cap} · {index! + 1} / {items.length}
      </p>
      <button ref={closeBtn} type="button" className="x" aria-label={labels.close} onClick={close}>
        <Arrow d="M5 5l10 10M15 5L5 15" />
      </button>
      <button type="button" className="pv" aria-label={labels.prev} onClick={() => go(-1)}>
        <Arrow d="M12.5 4.5 7 10l5.5 5.5" />
      </button>
      <button type="button" className="nx" aria-label={labels.next} onClick={() => go(1)}>
        <Arrow d="M7.5 4.5 13 10l-5.5 5.5" />
      </button>
    </div>
  );
}
