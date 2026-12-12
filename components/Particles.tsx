'use client';

import { useEffect, useRef } from 'react';

/**
 * Partículas de luz flotando en el negro, como polvo en el haz del proyector.
 * Lentas, pocas y suaves. Se pausan si la pestaña no está visible
 * y no se animan si la persona pidió reducir el movimiento.
 */
export default function Particles({ className = 'dust', density = 1, glow = 1 }: { className?: string; density?: number; glow?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // hueso, amarillo subtítulo y un azul frío como la "Luz de lenguajes"
    const tints = ['237,230,218', '237,230,218', '196,154,126', '150,190,255'];
    let w = 0, h = 0, dpr = 1, raf = 0, t = 0;

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; ph: number; c: string };
    let ps: P[] = [];

    const make = (): P => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() < 0.85 ? 0.6 + Math.random() * 1.3 : 1.8 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.04 - Math.random() * 0.16,
      a: Math.min(1, (0.15 + Math.random() * 0.45) * glow),
      tw: 0.004 + Math.random() * 0.012,
      ph: Math.random() * Math.PI * 2,
      c: tints[Math.floor(Math.random() * tints.length)],
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (w * h) / 16000) * density);
      ps = Array.from({ length: n }, make);
      if (reduce) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        const alpha = p.a * (0.55 + 0.45 * Math.sin(t * p.tw * 60 + p.ph));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(${p.c},${alpha})`);
        g.addColorStop(0.35, `rgba(${p.c},${alpha * 0.35})`);
        g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      t += 1 / 60;
      for (const p of ps) {
        p.x += p.vx + Math.sin(t * 0.3 + p.ph) * 0.05;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(step);
    };

    resize();
    if (!reduce) raf = requestAnimationFrame(step);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
