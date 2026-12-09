'use client';

import { useEffect, useRef, useState } from 'react';

export type Slide = { src: string; cap: string };

/**
 * Horizontal film-strip slider.
 * Arrows, mouse drag, trackpad / touch swipe and keyboard arrows move it.
 * Each slide is an <a data-lb> so the page Lightbox opens it large.
 */
export default function Slider({ slides, labels }: { slides: Slide[]; labels: { prev: string; next: string } }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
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
  }, []);

  const move = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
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
  // A drag should not open the lightbox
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
          <a key={s.src} href={s.src} data-lb data-cap={s.cap} className="sl-item">
            <img src={s.src} alt={s.cap} loading="lazy" draggable={false} />
            <span>{s.cap}</span>
          </a>
        ))}
      </div>
      <div className="sl-nav">
        <button type="button" aria-label={labels.prev} onClick={() => move(-1)} disabled={edge.start}>←</button>
        <button type="button" aria-label={labels.next} onClick={() => move(1)} disabled={edge.end}>→</button>
      </div>
    </div>
  );
}
