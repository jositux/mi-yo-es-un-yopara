import { SITE_URL, TEASER_ID } from '@/lib/data';

const data = {
  '@context': 'https://schema.org',
  '@type': 'Movie',
  name: 'Mi yo es un yopará',
  alternateName: 'Mi yo es un jopará',
  url: SITE_URL,
  image: `${SITE_URL}/img/og-mi-yo-es-un-yopara.jpg`,
  description:
    'Ensayo audiovisual que cruza animación 3D e imagen real, basado en el poema de Cristino Bogado. En la Triple Frontera, una piel se vuelve territorio y pequeñas criaturas de madera despiertan sobre ella.',
  genre: ['Experimental', 'Fantasía', 'Animación'],
  duration: 'PT14M44S',
  dateCreated: '2026',
  inLanguage: ['gn', 'es', 'pt'],
  countryOfOrigin: { '@type': 'Country', name: 'Argentina' },
  locationCreated: { '@type': 'Place', name: 'Oberá, Misiones, Argentina' },
  director: { '@type': 'Person', name: 'Josi Guaimas' },
  author: { '@type': 'Person', name: 'Cristino Bogado' },
  funder: { '@type': 'Organization', name: 'Instituto de Artes Audiovisuales de Misiones (IAAviM)' },
  trailer: {
    '@type': 'VideoObject',
    name: 'Mi yo es un yopará — Teaser',
    description: 'Teaser oficial de Mi yo es un yopará.',
    thumbnailUrl: `https://i.ytimg.com/vi/${TEASER_ID}/maxresdefault.jpg`,
    uploadDate: '2026-12-01',
    embedUrl: `https://www.youtube.com/embed/${TEASER_ID}`,
    contentUrl: `https://www.youtube.com/watch?v=${TEASER_ID}`,
  },
};

export default function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
