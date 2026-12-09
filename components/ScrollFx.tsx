'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Activa las apariciones al hacer scroll: todo elemento con [data-reveal]
 * recibe la clase "in" cuando entra en pantalla (una sola vez).
 */
export function RevealOnScroll() {
  // El menú de la home es transparente sobre el video y toma fondo al bajar
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('.nav-home');
    if (!nav) return;
    const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduced() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    document.documentElement.classList.add('fx');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/**
 * Texto que se ilumina palabra por palabra a medida que se hace scroll,
 * como si el proyector lo fuera revelando.
 */
export function ScrubText({ children, as: Tag = 'h2', className }: { children: string; as?: 'h2' | 'p'; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const words = children.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('span'));
    if (reduced()) {
      spans.forEach((s) => (s.style.opacity = '1'));
      return;
    }
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando el texto entra por abajo, 1 cuando llega al 35% superior
      const p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.92 - vh * 0.35)));
      const lit = p * spans.length;
      spans.forEach((s, i) => {
        const o = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(0.16 + o * 0.84);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Tag ref={ref as never} className={className} aria-label={children}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="scrub-w">
          {w}
          {/* la última palabra nunca queda sola en una línea */}
          {i < words.length - 2 ? ' ' : i === words.length - 2 ? '\u00a0' : ''}
        </span>
      ))}
    </Tag>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div data-reveal className={className} style={delay ? ({ '--d': `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}
