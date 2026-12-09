import { EMAIL, OG_IMAGE, SITE_URL, TEASER_ID } from '@/lib/data';

const DESC = {
  es: 'Ensayo audiovisual de Josi Guaimas que cruza animación e imagen real, basado en el poema homónimo de Cristino Bogado. Donde las lenguas se mezclan, una piel se vuelve territorio y pequeñas criaturas de madera despiertan sobre ella.',
  en: 'An audiovisual essay by Josi Guaimas combining animation and live action, based on the poem of the same name by Cristino Bogado. Where languages blend, skin becomes territory and small wooden creatures awaken upon it.',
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
        sameAs: [`https://www.youtube.com/watch?v=${TEASER_ID}`],
        trailer: {
          '@type': 'VideoObject',
          name: 'Mi yo es un yopará — Teaser',
          description: lang === 'es' ? 'Teaser oficial de Mi yo es un yopará.' : 'Official teaser for Mi yo es un yopará.',
          thumbnailUrl: `https://i.ytimg.com/vi/${TEASER_ID}/maxresdefault.jpg`,
          uploadDate: '2026-12-01',
          duration: 'PT30S',
          embedUrl: `https://www.youtube.com/embed/${TEASER_ID}`,
          contentUrl: `https://www.youtube.com/watch?v=${TEASER_ID}`,
        },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}
