import { EMAIL, OG_IMAGE, SITE_URL, TEASER_MP4, TEASER_POSTER } from '@/lib/data';

const DESC = {
  es: 'Ensayo audiovisual de Josi Guaimas que cruza animación e imagen real, basado en el poema homónimo de Cristino Bogado. Donde las palabras se mezclan, las pieles se vuelven territorio. Sobre ellas circulan los apyká, criaturas de madera que reciben el lenguaje y lo transmiten.',
  en: 'An audiovisual essay by Josi Guaimas combining animation and live action, based on the poem of the same name by Cristino Bogado. Where words blend, skins become territory. Across them move the apyká, wooden creatures that receive language and pass it on.',
};

/** Datos estructurados: sitio, personas y la película, en el idioma de la página. */
export default function JsonLd({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const home = lang === 'es' ? `${SITE_URL}/` : `${SITE_URL}/en`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Mi yo es un yopará',
        inLanguage: ['es', 'en'],
        publisher: { '@id': `${SITE_URL}/#josi` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#josi`,
        name: 'Josi Guaimas',
        jobTitle: lang === 'es' ? 'Director, artista e ingeniero de software' : 'Director, artist and software engineer',
        email: `mailto:${EMAIL}`,
        homeLocation: { '@type': 'Place', name: 'Oberá, Misiones, Argentina' },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#bogado`,
        name: 'Cristino Bogado',
        nationality: { '@type': 'Country', name: 'Paraguay' },
        jobTitle: lang === 'es' ? 'Escritor' : 'Writer',
      },
      {
        '@type': 'Movie',
        '@id': `${SITE_URL}/#film`,
        name: 'Mi yo es un yopará',
        alternateName: ['Mi yo es un jopará', 'My Self is a Yopará'],
        url: home,
        mainEntityOfPage: home,
        image: `${SITE_URL}${OG_IMAGE}`,
        description: DESC[lang],
        genre: lang === 'es' ? ['Ensayo audiovisual', 'Experimental', 'Animación'] : ['Audiovisual essay', 'Experimental', 'Animation'],
        keywords: 'yopará, jopará, guaraní, Triple Frontera, Misiones, apyká, Kurusú Jegua, Cristino Bogado, Josi Guaimas',
        duration: 'PT14M44S',
        dateCreated: '2026',
        inLanguage: ['gn', 'es', 'pt'],
        countryOfOrigin: { '@type': 'Country', name: 'Argentina' },
        locationCreated: { '@type': 'Place', name: 'Oberá, Misiones, Argentina' },
        director: { '@id': `${SITE_URL}/#josi` },
        author: { '@id': `${SITE_URL}/#josi` },
        isBasedOn: {
          '@type': 'CreativeWork',
          name: 'Mi yo es un yopará',
          genre: lang === 'es' ? 'Poema' : 'Poem',
          author: { '@id': `${SITE_URL}/#bogado` },
        },
        actor: { '@type': 'Person', name: 'Fiorella Ferro' },
        funder: [
          { '@type': 'Organization', name: 'Instituto de Artes Audiovisuales de Misiones (IAAviM)' },
          { '@type': 'GovernmentOrganization', name: lang === 'es' ? 'Gobierno de Misiones' : 'Government of Misiones' },
        ],
        trailer: {
          '@type': 'VideoObject',
          name: 'Mi yo es un yopará — Teaser',
          description: lang === 'es' ? 'Teaser oficial de Mi yo es un yopará.' : 'Official teaser for Mi yo es un yopará.',
          thumbnailUrl: `${SITE_URL}${TEASER_POSTER}`,
          uploadDate: '2026-12-01',
          duration: 'PT30S',
          contentUrl: `${SITE_URL}${TEASER_MP4}`,
          encodingFormat: 'video/mp4',
        },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}
