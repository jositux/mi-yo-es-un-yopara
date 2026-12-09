import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { es: `${SITE_URL}/`, en: `${SITE_URL}/en` } },
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: { es: `${SITE_URL}/`, en: `${SITE_URL}/en` } },
    },
    { url: `${SITE_URL}/prensa`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    {
      url: `${SITE_URL}/sponsors`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: { es: `${SITE_URL}/sponsors`, en: `${SITE_URL}/en/sponsors` } },
    },
    {
      url: `${SITE_URL}/en/sponsors`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: { languages: { es: `${SITE_URL}/sponsors`, en: `${SITE_URL}/en/sponsors` } },
    },
  ];
}
