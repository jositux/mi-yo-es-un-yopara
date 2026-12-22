'use client';

import { useEffect, useRef } from 'react';

/**
 * Partículas de luz flotando en el negro, como polvo en el haz del proyector.
 * Lentas, pocas y suaves. Se pausan si la pestaña no está visible
 * o el canvas quedó fuera de la vista. En pantallas táctiles van a media velocidad de cuadros,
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
    const touch = window.matchMedia('(pointer: coarse)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0, t = 0, last = 0, seen = true;

    // Cada color se dibuja una sola vez y después se copia: mucho más liviano que un degradado por punto y por cuadro
    const S = 32;
    const sprites = Object.fromEntries(
      [...new Set(tints)].map((c) => {
        const s = document.createElement('canvas');
        s.width = s.height = S;
        const x = s.getContext('2d')!;
        const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
        g.addColorStop(0, `rgba(${c},1)`);
        g.addColorStop(0.35, `rgba(${c},.35)`);
        g.addColorStop(1, `rgba(${c},0)`);
        x.fillStyle = g;
        x.fillRect(0, 0, S, S);
        return [c, s];
      }),
    );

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
      // En celular la barra del navegador cambia el alto al deslizar: no hace falta rehacer todo
      if (w === window.innerWidth && Math.abs(h - window.innerHeight) < 160) return;
      dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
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
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.drawImage(sprites[p.c], p.x - p.r * 4, p.y - p.r * 4, p.r * 8, p.r * 8);
      }
      ctx.globalAlpha = 1;
    };

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      if (touch && now - last < 30) return;
      const k = Math.min(3, last ? (now - last) / (1000 / 60) : 1); // misma velocidad a cualquier cadencia
      last = now;
      t += k / 60;
      for (const p of ps) {
        p.x += (p.vx + Math.sin(t * 0.3 + p.ph) * 0.05) * k;
        p.y += p.vy * k;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
      }
      draw();
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (!document.hidden && seen && !reduce) raf = requestAnimationFrame(step);
    };

    resize();
    if (!reduce) raf = requestAnimationFrame(step);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      onVis();
    });
    io.observe(canvas);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
