import type { Lang } from '@/lib/i18n';

/** Créditos, agradecimientos y apoyos: una sola fuente para la home, prensa, los datos estructurados y llms-full.txt. */

export const CREDITS: [string, string][] = [
  ['Guion y dirección', 'Josi Guaimas'],
  ['Producción general', 'Mica Chávez'],
  ['Poema y voz en off', 'Cristino Bogado'],
  ['Actriz niña', 'Fiorella Ferro'],
  ['Storyboard, montaje y edición', 'Rafa Prette'],
  ['Concept art, animación, VFX y SFX', 'Josi Guaimas'],
  ['Modelado 3D y texturizado', 'Yain Vieyra'],
  ['Dirección de fotografía', 'Leandro Ríos'],
  ['Filmación', 'Leandro Ríos, Jonathan Holoveski'],
  ['Diseño de altar', 'Henry Kleiven'],
  ['Dirección de arte altar', 'Carla Fleitas, Melanie Quintana Braga'],
  ['Esculturas apyká y máscara', 'Oscar Ortega, Roberto Rivas Meza'],
  ['Música apykás', 'Tonolec – Fonoteca INAMU. “Toke mitã”, álbum Cantos de la Tierra sin Mal. Coro de Niños de la comunidad mbya guaraní Yryapu y Pindo Poty de Misiones'],
  ['Música', 'Ignacia Etcheverry · Track Animalitos · Track Monsters'],
  ['Música banderas', 'Ambient Space Texture – Andrewkn · freesound.org, licencia CC0'],
  ['Música altar', 'Leandro Yahni'],
  ['Sonido de campo y foley', 'Héctor Borges'],
  ['Producción de campo', 'Judith Aguirre'],
  ['Técnicos altar', 'July Weirich, Mica Chávez, Judith Aguirre, Roberto Rivas Meza, Alejandro Krawczuk'],
  ['Iluminación', 'Alejandro Krawczuk, Martin Hut'],
  ['Foto fija', 'Gastón López'],
  ['Foto de archivo', 'Alma Ramos'],
  ['Maquillaje', 'Ariana Amaro'],
  ['Diseño gráfico', 'Vale Caballero'],
  ['Vestuario muñeca', 'Natalia Ruiz'],
];

/** Agradecimientos: primero familia e instituciones, después las personas (en celular se muestran distinto). */
const THANKS_ORGS =
  'Familia Antar por el Kurusú Jegua · FAyD UNaM · Museo del Barro, Asunción PY · Murga del Monte · Poéticas Ensayísticas Decoloniales · Taller de Investigación y Desarrollo de Arte · Interfaz';
const THANKS_PEOPLE =
  'Valeria Darnet · Valeria Anzuate · Mariano Sardón · Laura Zapalowski · Lorena Guaimas · Paula Carlson · Yésica Nuñez · Juan Marín · Santi Orti · Marga Cubino · Andrea Dulko · Zenci Ming · Nori Pedrozo · Tam Hassenruc';
const THANKS = `${THANKS_ORGS} · ${THANKS_PEOPLE}`;

export const SUPPORT: Record<Lang, string> = {
  es: 'Gobierno de Misiones · Instituto de Artes Audiovisuales de Misiones (IAAviM)',
  en: 'Government of Misiones · Instituto de Artes Audiovisuales de Misiones (IAAviM)',
};

/** Versión en inglés: los nombres de personas no cambian. */
const ROLE_EN: Record<string, string> = {
  'Guion y dirección': 'Written and directed by',
  'Producción general': 'Producer',
  'Poema y voz en off': 'Poem and voice-over',
  'Actriz niña': 'Child actress',
  'Storyboard, montaje y edición': 'Storyboard and editing',
  'Concept art, animación, VFX y SFX': 'Concept art, animation, VFX and SFX',
  'Modelado 3D y texturizado': '3D modeling and texturing',
  'Dirección de fotografía': 'Director of photography',
  Filmación: 'Camera',
  'Diseño de altar': 'Altar design',
  'Dirección de arte altar': 'Altar art direction',
  'Esculturas apyká y máscara': 'Apyká sculptures and mask',
  'Música apykás': 'Music, apykás',
  Música: 'Music',
  'Música banderas': 'Music, flags',
  'Música altar': 'Music, altar',
  'Sonido de campo y foley': 'Field sound and foley',
  'Producción de campo': 'Field producer',
  'Técnicos altar': 'Altar crew',
  Iluminación: 'Lighting',
  'Foto fija': 'Stills photographer',
  'Foto de archivo': 'Archival photography',
  Maquillaje: 'Makeup',
  'Diseño gráfico': 'Graphic design',
  'Vestuario muñeca': 'Doll costume',
};

const NAME_EN: Record<string, string> = {
  'Tonolec – Fonoteca INAMU. “Toke mitã”, álbum Cantos de la Tierra sin Mal. Coro de Niños de la comunidad mbya guaraní Yryapu y Pindo Poty de Misiones':
    'Tonolec – Fonoteca INAMU. “Toke mitã”, from the album Cantos de la Tierra sin Mal. Children’s choir of the Mbya Guaraní communities Yryapu and Pindo Poty, Misiones',
  'Ambient Space Texture – Andrewkn · freesound.org, licencia CC0': 'Ambient Space Texture – Andrewkn · freesound.org, CC0 license',
};

const thanksEn = (thanks: string) =>
  thanks
    .replace('Familia Antar por el Kurusú Jegua', 'Antar family, for the Kurusú Jegua')
    .replace('Asunción PY', 'Asunción, Paraguay');

export const role = (r: string, lang: Lang) => (lang === 'es' ? r : ROLE_EN[r] ?? r);
export const credit = (n: string, lang: Lang) => (lang === 'es' ? n : NAME_EN[n] ?? n);

/** Agradecimientos en el idioma de la página; `org` separa familia e instituciones de las personas. */
export const thanksList = (lang: Lang): { name: string; org: boolean }[] => {
  const orgs = THANKS_ORGS.split(' · ').length;
  return THANKS.split(' · ').map((n, i) => ({ name: lang === 'es' ? n : thanksEn(n), org: i < orgs }));
};
