'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const OUT_MS = 380;
const isEn = (path: string) => /^\/en(\/|$)/.test(path);

/**
 * Transición entre páginas: al hacer clic en un link interno, la página actual
 * se desvanece a negro y recién entonces se navega. La nueva entra con fade (.page en globals.css).
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.remove('is-leaving');
  }, [pathname]);

  // Al volver con «atrás» el navegador puede restaurar la página ya desvanecida
  useEffect(() => {
    const onShow = () => document.documentElement.classList.remove('is-leaving');
    addEventListener('pageshow', onShow);
    return () => removeEventListener('pageshow', onShow);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || a.target || a.hasAttribute('download') || a.hasAttribute('data-lb')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // anclas y misma página
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return; // archivos (jpg, zip, txt…)
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      document.documentElement.classList.add('is-leaving');
      const to = url.pathname + url.search + url.hash;
      // Al cambiar de idioma se carga el documento completo: cada idioma tiene su propio <html lang>
      const otherLang = isEn(url.pathname) !== isEn(location.pathname);
      window.setTimeout(() => (otherLang ? location.assign(to) : router.push(to)), OUT_MS);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return null;
}
