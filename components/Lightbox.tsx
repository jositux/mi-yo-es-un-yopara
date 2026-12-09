'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type Item = { src: string; cap: string };

/**
 * Opens any <a data-lb data-cap="..."> on the page in a fullscreen viewer.
 * Arrows / swipe to navigate, Esc or click outside to close.
 */
export default function Lightbox({ labels }: { labels: { close: string; prev: string; next: string } }) {
  const [items, setItems] = useState<Item[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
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
        setIndex(i);
      };
      a.addEventListener('click', h);
      return () => a.removeEventListener('click', h);
    });
    return () => handlers.forEach((off) => off());
  }, []);

  const open = index !== null;
  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoom) setZoom(false);
        else setIndex(null);
      }
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, go, zoom]);

  if (!open || !items[index!]) return null;
  const it = items[index!];

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button className="lb-x" aria-label={labels.close} onClick={() => setIndex(null)}>×</button>
      <button className="lb-pv" aria-label={labels.prev} onClick={() => go(-1)}>‹</button>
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
      <button className="lb-nx" aria-label={labels.next} onClick={() => go(1)}>›</button>
      <div className="lb-cap">
        {it.cap} · {index! + 1} / {items.length}
      </div>
    </div>
  );
}
