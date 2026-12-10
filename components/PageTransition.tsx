'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const OUT_MS = 380;

/**
 * Transición entre páginas: al hacer clic en un link interno, la página actual
 * se desvanece a negro y recién entonces se navega. La nueva entra con fade (ver template.tsx).
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const d = document.documentElement;
    d.classList.remove('is-leaving');
    d.lang = /^\/en(\/|$)/.test(pathname) ? 'en' : 'es';
  }, [pathname]);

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
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), OUT_MS);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return null;
}
