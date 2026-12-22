import type { Metadata, Viewport } from 'next';
import { ROUTES, type Lang, type PageKey } from '@/lib/i18n';
import { OG_IMAGE, SITE_URL } from '@/lib/site';

type Seo = { title: string; description: string; ogTitle: string; ogDescription: string };

/** Título y descripción de cada página, para buscadores y para compartir. */
export const SEO: Record<PageKey, Record<Lang, Seo>> = {
  home: {
    es: {
      title: 'Mi yo es un yopará · Ensayo audiovisual de Josi Guaimas',
      description:
        'Ensayo audiovisual de Josi Guaimas basado en el poema de Cristino Bogado. Animación e imagen real sobre la identidad mestiza de la Triple Frontera.',
      ogTitle: 'Mi yo es un yopará',
      ogDescription: 'Un ensayo audiovisual sobre la identidad mestiza de la Triple Frontera, basado en el poema de Cristino Bogado.',
    },
    en: {
      title: 'Mi yo es un yopará · An audiovisual essay by Josi Guaimas',
      description:
        'An audiovisual essay by Josi Guaimas based on the poem by Cristino Bogado. Animation and live action about the mixed identity of the Triple Frontier.',
      ogTitle: 'Mi yo es un yopará',
      ogDescription: 'An audiovisual essay about the mixed identity of the Triple Frontier, based on the poem by Cristino Bogado.',
    },
  },
  press: {
    es: {
      title: 'Prensa · Press kit',
      description:
        'Press kit de Mi yo es un yopará, de Josi Guaimas: sinopsis, ficha técnica, afiches, fotogramas en alta para descargar, música, director y créditos.',
      ogTitle: 'Mi yo es un yopará · Press kit',
      ogDescription: 'Sinopsis, ficha técnica, afiches, fotogramas en alta, música y créditos.',
    },
    en: {
      title: 'Press kit',
      description:
        'Press kit for Mi yo es un yopará, by Josi Guaimas: synopsis, technical sheet, posters, high-resolution stills to download, music, director and credits.',
      ogTitle: 'Mi yo es un yopará · Press kit',
      ogDescription: 'Synopsis, technical sheet, posters, high-resolution stills, music and credits.',
    },
  },
  sponsors: {
    es: {
      title: 'Sponsors',
      description:
        'Sé sponsor de Mi yo es un yopará: 2 años de presencia de tu marca, estreno en mayo de 2027 y circuito de festivales 2027–2028.',
      ogTitle: 'Sé sponsor de Mi yo es un yopará',
      ogDescription: '2 años de presencia de marca, estreno en mayo de 2027 y festivales 2027–2028.',
    },
    en: {
      title: 'Become a sponsor',
      description:
        'Sponsor Mi yo es un yopará, by Josi Guaimas: two years of brand visibility, premiere in May 2027 and a 2027–2028 festival circuit.',
      ogTitle: 'Sponsor Mi yo es un yopará',
      ogDescription: 'Two years of brand visibility, premiere in May 2027 and festivals in 2027–2028.',
    },
  },
};

const OG_ALT: Record<Lang, string> = {
  es: 'Mi yo es un yopará — ensayo audiovisual de Josi Guaimas',
  en: 'Mi yo es un yopará — an audiovisual essay by Josi Guaimas',
};

/** Versiones de una página por idioma (hreflang); x-default es la española. */
export const alternates = (page: PageKey) => ({ es: ROUTES[page].es, en: ROUTES[page].en, 'x-default': ROUTES[page].es });

/** Lo que comparten todas las páginas de un idioma. */
export const baseMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: { default: SEO.home[lang].title, template: '%s · Mi yo es un yopará' },
  description: SEO.home[lang].description,
  applicationName: 'Mi yo es un yopará',
  authors: [{ name: 'Josi Guaimas' }],
  creator: 'Josi Guaimas',
  publisher: 'Josi Guaimas',
  category: 'film',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
});

/** Metadatos completos de una página: canónica, idiomas y tarjetas para compartir. */
export function pageMetadata(page: PageKey, lang: Lang): Metadata {
  const s = SEO[page][lang];
  const images = [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT[lang] }];
  return {
    title: page === 'home' ? { absolute: s.title } : s.title,
    description: s.description,
    alternates: { canonical: ROUTES[page][lang], languages: alternates(page) },
    openGraph: {
      type: 'website',
      siteName: 'Mi yo es un yopará',
      url: ROUTES[page][lang],
      locale: lang === 'es' ? 'es_AR' : 'en_US',
      alternateLocale: lang === 'es' ? 'en_US' : 'es_AR',
      title: s.ogTitle,
      description: s.ogDescription,
      images,
    },
    twitter: { card: 'summary_large_image', title: s.ogTitle, description: s.ogDescription, images },
  };
}

export const notFoundMetadata: Metadata = {
  title: 'Página no encontrada · Page not found',
  robots: { index: false, follow: true },
};

export const baseViewport: Viewport = { themeColor: '#EFE6D8' };
