'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { GA_ID } from '@/lib/data';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

const KEY = 'miyo-consent';

/** Envía un evento a Google Analytics (no hace nada si GA no está cargado). */
export function track(name: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', name, params);
}

/**
 * Google Analytics 4 con Consent Mode: arranca sin cookies hasta que la persona acepta.
 * Eventos automáticos de GA (medición mejorada): clics a sitios externos y descargas.
 * Eventos propios:
 *  - sponsor_view  cuando un elemento [data-sponsor] aparece en pantalla (una vez por página)
 *  - sponsor_click cuando se hace clic en un elemento [data-sponsor]
 *  - [data-track="nombre"] en cualquier botón o link envía ese evento al hacer clic
 */
export default function GoogleAnalytics() {
  const pathname = usePathname();
  const [ask, setAsk] = useState(false);
  const es = !/^\/en(\/|$)/.test(pathname);

  // Preguntar solo si nunca respondió.
  useEffect(() => {
    if (!GA_ID) return;
    try {
      setAsk(!localStorage.getItem(KEY));
    } catch {
      setAsk(true);
    }
  }, []);

  // Las vistas de página (también al navegar dentro del sitio) las registra la medición mejorada de GA.

  // Clics con data-track / data-sponsor.
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.('[data-track], [data-sponsor]') as HTMLElement | null;
      if (!el) return;
      if (el.dataset.sponsor) track('sponsor_click', { sponsor: el.dataset.sponsor, page: pathname });
      if (el.dataset.track) track(el.dataset.track, { page: pathname });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [pathname]);

  // Impresiones de logos de sponsors.
  useEffect(() => {
    if (!GA_ID) return;
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const name = (e.target as HTMLElement).dataset.sponsor;
          if (e.isIntersecting && name && !seen.has(name)) {
            seen.add(name);
            track('sponsor_view', { sponsor: name, page: pathname });
          }
        }),
      { threshold: 0.6 },
    );
    const t = window.setTimeout(() => document.querySelectorAll('[data-sponsor]').forEach((el) => io.observe(el)), 400);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [pathname]);

  if (!GA_ID) return null;

  const answer = (granted: boolean) => {
    try {
      localStorage.setItem(KEY, granted ? 'granted' : 'denied');
    } catch {}
    window.gtag?.('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
    setAsk(false);
  };

  return (
    <>
      <Script id="ga-consent" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var c=null;try{c=localStorage.getItem('${KEY}')}catch(e){}
gtag('consent','default',{analytics_storage:c==='granted'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      {ask && (
        <div className="consent" role="region" aria-label={es ? 'Cookies' : 'Cookies'}>
          <p>
            {es
              ? 'Usamos cookies de analítica para saber cómo se usa el sitio.'
              : 'We use analytics cookies to understand how the site is used.'}
          </p>
          <div>
            <button type="button" className="btn" onClick={() => answer(false)}>{es ? 'Rechazar' : 'Decline'}</button>
            <button type="button" className="btn btn-light" onClick={() => answer(true)}>{es ? 'Aceptar' : 'Accept'}</button>
          </div>
        </div>
      )}
    </>
  );
}
