import { CREDITS } from '@/lib/content/credits';
import { FAQ } from '@/lib/content/faq';
import { reelSlides } from '@/lib/content/stills';
import { UI } from '@/lib/content/ui';
import { faqHref, ROUTES, type Lang, type PageKey } from '@/lib/i18n';
import { SEO } from '@/lib/seo/metadata';
import { EMAIL, OG_IMAGE, POSTER_H, POSTER_V, SITE_URL, TEASER_MP4, TEASER_POSTER } from '@/lib/site';

/**
 * Datos estructurados (schema.org) de cada página: le dicen a buscadores y asistentes de IA qué es la película,
 * quién la hizo y cómo se relacionan las páginas. Cada entidad tiene un @id fijo para que no se dupliquen.
 */
type Node = Record<string, unknown>;
const abs = (path: string) => SITE_URL + path;
const ID = { site: abs('/#website'), josi: abs('/#josi'), bogado: abs('/#bogado'), film: abs('/#film') };
const ref = (id: string) => ({ '@id': id });

const DESCRIPTION: Record<Lang, string> = {
  es: 'Ensayo audiovisual de Josi Guaimas que cruza animación e imagen real, basado en el poema homónimo de Cristino Bogado. Donde las palabras se mezclan, las pieles se vuelven territorio. Sobre ellas circulan los apyká, criaturas de madera que reciben el lenguaje y lo transmiten.',
  en: 'An audiovisual essay by Josi Guaimas combining animation and live action, based on the poem of the same name by Cristino Bogado. Where words blend, skins become territory. Across them move the apyká, wooden creatures that receive language and pass it on.',
};

const credited = (role: string) => CREDITS.find(([r]) => r === role)?.[1] ?? '';
const person = (name: string): Node => ({ '@type': 'Person', name });

const website: Node = {
  '@type': 'WebSite',
  '@id': ID.site,
  url: abs('/'),
  name: 'Mi yo es un yopará',
  inLanguage: ['es', 'en'],
  publisher: ref(ID.josi),
  about: ref(ID.film),
};

const people = (lang: Lang): Node[] => [
  {
    '@type': 'Person',
    '@id': ID.josi,
    name: 'Josi Guaimas',
    jobTitle: lang === 'es' ? 'Director, artista e ingeniero de software' : 'Director, artist and software engineer',
    email: `mailto:${EMAIL}`,
    url: abs(ROUTES.press[lang]),
    homeLocation: { '@type': 'Place', name: 'Oberá, Misiones, Argentina' },
    memberOf: { '@type': 'Organization', name: 'Interfaz.co' },
    knowsAbout:
      lang === 'es'
        ? ['Animación', 'Instalaciones interactivas', 'Estéticas fronterizas', 'Decolonialidad', 'Triple Frontera']
        : ['Animation', 'Interactive installations', 'Border aesthetics', 'Decoloniality', 'Triple Frontier'],
  },
  {
    '@type': 'Person',
    '@id': ID.bogado,
    name: 'Cristino Bogado',
    alternateName: 'Paranaländer',
    birthPlace: { '@type': 'Place', name: 'Asunción, Paraguay' },
    nationality: { '@type': 'Country', name: 'Paraguay' },
    jobTitle: lang === 'es' ? 'Poeta, narrador y periodista cultural' : 'Poet, fiction writer and cultural journalist',
  },
];

const teaser = (lang: Lang): Node => ({
  '@type': 'VideoObject',
  '@id': abs('/#teaser'),
  name: 'Mi yo es un yopará — Teaser',
  description: lang === 'es' ? 'Teaser oficial de Mi yo es un yopará.' : 'Official teaser for Mi yo es un yopará.',
  thumbnailUrl: abs(TEASER_POSTER),
  uploadDate: '2026-12-01T00:00:00-03:00',
  duration: 'PT30S',
  contentUrl: abs(TEASER_MP4),
  encodingFormat: 'video/mp4',
});

const film = (lang: Lang): Node => ({
  '@type': 'Movie',
  '@id': ID.film,
  name: 'Mi yo es un yopará',
  alternateName: ['Mi yo es un jopará', 'My Self is a Yopará'],
  url: abs(ROUTES.home[lang]),
  image: [abs(OG_IMAGE), abs(POSTER_V), abs(POSTER_H)],
  description: DESCRIPTION[lang],
  genre: lang === 'es' ? ['Ensayo audiovisual', 'Cortometraje', 'Experimental', 'Animación'] : ['Audiovisual essay', 'Short film', 'Experimental', 'Animation'],
  keywords: 'yopará, jopará, guaraní, Triple Frontera, Misiones, apyká, Kurusú Jegua, Cristino Bogado, Josi Guaimas',
  about: [
    { '@type': 'Thing', name: 'Jopará', alternateName: 'Yopará', sameAs: 'https://en.wikipedia.org/wiki/Jopara' },
    { '@type': 'Place', name: lang === 'es' ? 'Triple Frontera' : 'Triple Frontier', sameAs: 'https://en.wikipedia.org/wiki/Triple_Frontier' },
  ],
  duration: 'PT14M44S',
  dateCreated: '2026',
  releasedEvent: {
    '@type': 'PublicationEvent',
    name: lang === 'es' ? 'Estreno' : 'Premiere',
    startDate: '2027-05',
  },
  inLanguage: ['gn', 'es', 'pt'],
  countryOfOrigin: { '@type': 'Country', name: 'Argentina' },
  locationCreated: { '@type': 'Place', name: 'Oberá, Misiones, Argentina' },
  director: ref(ID.josi),
  author: ref(ID.josi),
  producer: person(credited('Producción general')),
  editor: person(credited('Storyboard, montaje y edición')),
  actor: person(credited('Actriz niña')),
  musicBy: [person('Ignacia Etcheverry'), person(credited('Música altar')), { '@type': 'MusicGroup', name: 'Tonolec' }],
  isBasedOn: {
    '@type': 'CreativeWork',
    name: 'Mi yo es un yopará',
    genre: lang === 'es' ? 'Poema' : 'Poem',
    author: ref(ID.bogado),
  },
  funder: [
    { '@type': 'Organization', name: 'Instituto de Artes Audiovisuales de Misiones (IAAviM)', url: 'https://www.iaavim.gob.ar/' },
    { '@type': 'GovernmentOrganization', name: lang === 'es' ? 'Gobierno de Misiones' : 'Government of Misiones' },
  ],
  trailer: teaser(lang),
});

const webPage = (page: PageKey, lang: Lang): Node => ({
  '@type': 'WebPage',
  '@id': `${abs(ROUTES[page][lang])}#webpage`,
  url: abs(ROUTES[page][lang]),
  name: SEO[page][lang].ogTitle,
  description: SEO[page][lang].description,
  inLanguage: lang,
  isPartOf: ref(ID.site),
  about: ref(ID.film),
  ...(page === 'home' ? { mainEntity: ref(ID.film) } : {}),
  primaryImageOfPage: abs(OG_IMAGE),
});

const breadcrumb = (page: PageKey, lang: Lang): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Mi yo es un yopará', item: abs(ROUTES.home[lang]) },
    { '@type': 'ListItem', position: 2, name: page === 'press' ? UI[lang].press : 'Sponsors', item: abs(ROUTES[page][lang]) },
  ],
});

const faq = (lang: Lang): Node => ({
  '@type': 'FAQPage',
  '@id': abs(faqHref(lang)),
  url: abs(faqHref(lang)),
  inLanguage: lang,
  about: ref(ID.film),
  mainEntity: FAQ[lang].map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

/** Fotogramas y afiches con su crédito: dice de quién son y dónde se piden. */
const images = (lang: Lang): Node[] =>
  [...reelSlides(lang), { src: POSTER_V, cap: lang === 'es' ? 'Afiche oficial' : 'Official poster' }, { src: POSTER_H, cap: lang === 'es' ? 'Afiche horizontal' : 'Horizontal poster' }].map(
    ({ src, cap }) => ({
      '@type': 'ImageObject',
      contentUrl: abs(src),
      name: cap,
      caption: `${cap} — Mi yo es un yopará`,
      creditText: 'Mi yo es un yopará, de Josi Guaimas',
      creator: ref(ID.josi),
      copyrightNotice: 'Josi Guaimas',
      acquireLicensePage: abs(ROUTES.press[lang]),
    }),
  );

export function pageGraph(page: PageKey, lang: Lang) {
  const nodes: Node[] = [website, webPage(page, lang), film(lang), ...people(lang)];
  if (page === 'home') nodes.push(faq(lang));
  else nodes.push(breadcrumb(page, lang));
  if (page === 'press') nodes.push(...images(lang));
  return { '@context': 'https://schema.org', '@graph': nodes };
}
