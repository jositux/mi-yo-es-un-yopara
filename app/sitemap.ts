import type { MetadataRoute } from 'next';
import { reelSlides } from '@/lib/content/stills';
import { ROUTES, type Lang, type PageKey } from '@/lib/i18n';
import { alternates } from '@/lib/seo/metadata';
import { POSTER_H, POSTER_V, SITE_URL, TEASER_MP4, TEASER_POSTER } from '@/lib/site';

/** Fecha del último cambio de contenido. Actualizarla al cambiar textos: Google ignora fechas que cambian solas. */
const UPDATED = '2026-12-22';
const PRIORITY: Record<PageKey, number> = { home: 1, press: 0.9, sponsors: 0.7 };
const abs = (path: string) => SITE_URL + path;

/** Todas las páginas con su versión en el otro idioma, las imágenes de prensa y el teaser. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(ROUTES) as PageKey[]).flatMap((page) =>
    (['es', 'en'] as Lang[]).map((lang) => ({
      url: abs(ROUTES[page][lang]),
      lastModified: UPDATED,
      priority: PRIORITY[page],
      alternates: { languages: Object.fromEntries(Object.entries(alternates(page)).map(([l, p]) => [l, abs(p)])) },
      ...(page === 'press' ? { images: [POSTER_V, POSTER_H, ...reelSlides(lang).map((s) => s.src)].map(abs) } : {}),
      ...(page === 'home'
        ? {
            videos: [
              {
                title: 'Mi yo es un yopará — Teaser',
                thumbnail_loc: abs(TEASER_POSTER),
                description: lang === 'es' ? 'Teaser oficial de Mi yo es un yopará, de Josi Guaimas.' : 'Official teaser for Mi yo es un yopará, by Josi Guaimas.',
                content_loc: abs(TEASER_MP4),
                duration: 30,
              },
            ],
          }
        : {}),
    })),
  );
}
