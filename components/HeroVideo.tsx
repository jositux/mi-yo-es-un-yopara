'use client';

import { useEffect, useRef, useState } from 'react';

const DESKTOP = { src: '/video/hero-loop.mp4', poster: '/img/hero-poster.jpg' };
const MOBILE = { src: '/video/hero-loop-mobile.mp4', poster: '/img/hero-poster-mobile.jpg' };
const MOBILE_MQ = '(max-width: 700px) and (orientation: portrait)';

type NetInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Video del hero con carga diferida: primero se ve la imagen fija y el resto de la página;
 * cuando terminó de cargar lo esencial, baja el video y aparece con un fundido.
 * Con ahorro de datos o conexión muy lenta, se queda la imagen fija.
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const net = (navigator as Navigator & { connection?: NetInfo }).connection;
    const slow = net?.saveData || /(^|-)2g$/.test(net?.effectiveType ?? '');
    if (slow) return;

    let idle = 0;
    const start = () => {
      // iOS exige que el video esté silenciado e inline como atributo, no solo como propiedad.
      v.muted = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.src = matchMedia(MOBILE_MQ).matches ? MOBILE.src : DESKTOP.src;
      v.load();
      const tryPlay = () => v.play().catch(() => {});
      v.addEventListener('canplay', tryPlay, { once: true });
      tryPlay();
    };
    const schedule = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      idle = ric ? ric(start, { timeout: 1200 }) : window.setTimeout(start, 300);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      window.clearTimeout(idle);
    };
  }, []);

  return (
    <>
      <picture>
        <source media={MOBILE_MQ} srcSet={MOBILE.poster} />
        <img className="frame-media h-poster" src={DESKTOP.poster} alt="" width={1280} height={720} fetchPriority="high" />
      </picture>
      <video
        ref={ref}
        className={ready ? 'frame-media h-video is-ready' : 'frame-media h-video'}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setReady(true)}
      />
    </>
  );
}
