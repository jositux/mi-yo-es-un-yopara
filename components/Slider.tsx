'use client';

import { thumb } from '@/lib/data';

import { useEffect, useRef, useState } from 'react';

export type Slide = { src: string; cap: string };

const Arrow = ({ dir }: { dir: 'l' | 'r' }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <path
      d={dir === 'l' ? 'M12.5 4.5 7 10l5.5 5.5' : 'M7.5 4.5 13 10l-5.5 5.5'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Tira de fotogramas: 3 por vista en desktop, 1 en mobile.
 * Flechas, arrastre con mouse, swipe y teclado. Cada imagen abre el Lightbox.
 */
export default function Slider({
  slides,
  labels,
}: {
  slides: Slide[];
  labels: { prev: string; next: string; of: string; unit: string };
}) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [view, setView] = useState({ first: 1, last: 3, start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const item = el.firstElementChild as HTMLElement;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = item.offsetWidth + gap;
    const perView = Math.max(1, Math.round((el.clientWidth - parseFloat(getComputedStyle(el).paddingLeft) * 2 + gap) / step));
    const first = Math.min(slides.length, Math.round(el.scrollLeft / step) + 1);
    setView({
      first,
      last: Math.min(slides.length, first + perView - 1),
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  };

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const move = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const el = track.current!;
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false };
    el.classList.add('is-drag');
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) d.moved = true;
    track.current!.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    drag.current.down = false;
    track.current?.classList.remove('is-drag');
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <div className="sl">
      <div
        ref={track}
        className="sl-track"
        tabIndex={0}
        aria-label={labels.unit}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1);
          if (e.key === 'ArrowLeft') move(-1);
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        {slides.map((s) => (
          <figure key={s.src} className="sl-item">
            <a href={s.src} data-lb data-cap={s.cap}>
              <img src={thumb(s.src)} alt={s.cap} loading="lazy" decoding="async" draggable={false} width={960} height={540} />
            </a>
            <figcaption>{s.cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className="sl-bar">
        <p className="sl-count">
          <b>{view.first === view.last ? view.first : `${view.first}–${view.last}`}</b> {labels.of} {slides.length} {labels.unit}
        </p>
        <div className="sl-nav">
          <button type="button" aria-label={labels.prev} onClick={() => move(-1)} disabled={view.start}><Arrow dir="l" /></button>
          <button type="button" aria-label={labels.next} onClick={() => move(1)} disabled={view.end}><Arrow dir="r" /></button>
        </div>
      </div>
    </div>
  );
}
