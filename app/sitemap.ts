import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/data';

// Cada página con su versión en el otro idioma (hreflang).
const PAIRS: { es: string; en: string | null; priority: number }[] = [
  { es: '/', en: '/en', priority: 1 },
  { es: '/prensa', en: '/en/press', priority: 0.9 },
  { es: '/sponsors', en: '/en/sponsors', priority: 0.7 },
  { es: '/preguntas', en: '/en/faq', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAIRS.flatMap(({ es, en, priority }) => {
    const languages = en ? { es: `${SITE_URL}${es}`, en: `${SITE_URL}${en}`, 'x-default': `${SITE_URL}${es}` } : undefined;
    const base = { lastModified: now, changeFrequency: 'monthly' as const, alternates: languages ? { languages } : undefined };
    return [
      { url: `${SITE_URL}${es}`, priority, ...base },
      ...(en ? [{ url: `${SITE_URL}${en}`, priority: Math.max(0.5, priority - 0.1), ...base }] : []),
    ];
  });
}
