export const SITE_URL = 'https://www.miyoesunyopara.com';
export const OG_IMAGE = '/img/og-mi-yo-es-un-yopara.jpg';
/**
 * ID de medición de Google Analytics 4. Viene de la variable NEXT_PUBLIC_GA_ID de Vercel,
 * cargada solo en Production: en las versiones de prueba y en local queda vacío y GA no carga.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

export const TEASER_MP4 = '/video/teaser-mi-yo-es-un-yopara.mp4';

export const TEASER_POSTER = '/img/stills/dunas-al-anochecer.jpg';
export const EMAIL = 'jm.guaimas@gmail.com';
export const PHONE = '+54 9 3755 655531';

export const POSTER_V = '/img/mi-yo-es-un-yopara-afiche-800x1200.jpg';
export const POSTER_H = '/img/mi-yo-es-un-yopara-afiche-horizontal-1200x800.jpg';
export const AUDIO_ALTAR = '/audio/leandro-yahni-final-kurusu-jegua.mp3';

/** Miniatura liviana (960 px) para grillas y sliders; el original queda para el lightbox y la descarga. */
export const thumb = (src: string) => '/img/t/' + src.split('/').pop();

const img = (n: string, slug: string) => `/img/mi-yo-es-un-yopara-prensa-${n}-${slug}.jpg`;

export type Still = { src: string; es: string; en: string; wide?: boolean };

export const STILLS: Record<string, Still> = {
  yuyos: { src: img('01', 'yerbas-y-mortero'), es: 'Yuyos', en: 'Herbs' },
  mandarina: { src: img('02', 'mandarinas-y-chipas'), es: 'Mandarinas y coxinhas', en: 'Tangerines and coxinhas' },
  patita: { src: img('03', 'pata-de-madera-sobre-piel'), es: 'Patita de Yaguareté Apyká', en: 'Apyká jaguar paw' },
  piel: { src: img('04', 'piel-paisaje'), es: 'Piel paisaje', en: 'Skin landscape', wide: true },
  manada: { src: img('05', 'apyka-en-manada'), es: 'Manada Apyká', en: 'Apyká herd' },
  coati: { src: img('06', 'coati-de-madera'), es: 'Coatí Apyká', en: 'Apyká coati' },
  yaguarete: { src: img('07', 'yaguarete-y-tortuga'), es: 'Yaguareté y tortuga Apyká', en: 'Apyká jaguar and turtle' },
  tortugas: { src: img('08', 'tortugas-apyka'), es: 'Tortugas Apyká', en: 'Apyká turtles' },
  maiz: { src: img('09', 'maiz-y-porotos'), es: 'Locro y porotos', en: 'Locro and beans' },
  bolsos: { src: img('10', 'bolsos-del-mercado'), es: 'Bolsos del mercado de frontera', en: 'Border market bags' },
  tatu: { src: img('11', 'tatu-de-madera'), es: 'Tatú Apyká', en: 'Apyká armadillo' },
  pecari: { src: img('13', 'pecari-apyka'), es: 'Pecarí Apyká', en: 'Apyká peccary' },
  ordem: { src: img('14', 'ordem-e-progresso'), es: 'Ordem e progresso', en: 'Ordem e progresso' },
  almidon: { src: img('15', 'almidon-de-mandioca'), es: 'Almidón de mandioca', en: 'Cassava starch' },
  manito: { src: img('16', 'manito'), es: 'Manito Linda La Blair', en: 'Little hand' },
  playmobil: { src: img('17', 'figura-en-el-desierto-de-piel'), es: 'Playmobil Mi Yo', en: 'Playmobil Mi Yo', wide: true },
};

// Fotogramas nuevos del slider: archivo → [título ES, título EN]
const NEW: Record<string, [string, string]> = {
  'retrato-en-el-altar': ['Retrato en el Kurusú Jegua', 'Portrait at the Kurusú Jegua'],
  'animales-sobre-la-piel': ['Apyká recorren la piel', 'Apyká crossing the skin'],
  'cruz-de-neon': ['Cruz de neón en el Kurusú Jegua', 'Neon cross at the Kurusú Jegua'],
  'bandera-micelio': ['Bandera micelio', 'Mycelium flag'],
  chipa: ['Chipa', 'Chipa'],
  'la-muneca': ['Linda La Blair', 'Linda La Blair'],
  'criatura-sobre-la-piel': ['Yaguareté Apyká', 'Apyká jaguar'],
  'rosarios-de-chipa': ['Rosario de porotos y caramelos', 'Rosary of beans and candies'],
  'mascara-en-el-desierto': ['Máscara leporino', 'Leporino mask'],
  'bolsos-con-mandioca': ['Bolsos del mercado con mandioca', 'Market bags with cassava'],
  'nina-en-el-altar': ['La niña en el Kurusú Jegua', 'The girl at the Kurusú Jegua'],
  almidon: ['Almidón de mandioca', 'Cassava starch'],
  'yuyos-en-el-altar': ['Yuyos en el Kurusú Jegua', 'Herbs at the Kurusú Jegua'],
  'filamentos-de-luz': ['Luz de lenguajes', 'Light of languages'],
};
/** Orden de la galería: el mismo en home, prensa y sponsors. */
const ORDER: string[] = [
  'retrato-en-el-altar', 'animales-sobre-la-piel', 'manada', 'cruz-de-neon', 'bandera-micelio', 'chipa', 'coati',
  'la-muneca', 'criatura-sobre-la-piel', 'rosarios-de-chipa', 'tatu', 'mascara-en-el-desierto', 'bolsos-con-mandioca',
  'yaguarete', 'nina-en-el-altar', 'almidon', 'tortugas', 'yuyos-en-el-altar', 'filamentos-de-luz', 'pecari',
  'mandarina', 'maiz', 'bolsos', 'patita', 'manito', 'piel', 'ordem', 'playmobil',
];
export type Slide = { src: string; cap: string; dl?: string };
export const reelSlides = (lang: 'es' | 'en', dl?: string): Slide[] =>
  ORDER.map((k) => {
    if (NEW[k]) return { src: `/img/stills/${k}.jpg`, cap: NEW[k][lang === 'es' ? 0 : 1], dl };
    const s = STILLS[k];
    return { src: s.src, cap: lang === 'es' ? s.es : s.en, dl };
  });

export const PRESS_GALLERY = [
  'yuyos', 'mandarina', 'patita', 'piel', 'manada', 'coati', 'yaguarete', 'tortugas',
  'maiz', 'bolsos', 'tatu', 'pecari', 'ordem', 'almidon', 'manito', 'playmobil',
] as const;

export const SPONSOR_GALLERY = ['manada', 'patita', 'coati', 'tatu', 'mandarina', 'almidon', 'manito', 'playmobil'] as const;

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
  ['Dirección de arte altar', 'Carla Fleitas, Melanie Quintana'],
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
export const THANKS_ORGS =
  'Familia Antar por el Kurusú Jegua · FAyD UNaM · Museo del Barro, Asunción PY · Murga del Monte · Poéticas Ensayísticas Decoloniales · Taller de Investigación y Desarrollo de Arte · Interfaz';
export const THANKS_PEOPLE =
  'Valeria Darnet · Valeria Anzuate · Mariano Sardón · Laura Zapalowski · Lorena Guaimas · Paula Carlson · Yésica Nuñez · Juan Marín · Santi Orti · Marga Cubino · Andrea Dulko · Zenci Ming · Nori Pedrozo · Tam Hassenruc';
export const THANKS = `${THANKS_ORGS} · ${THANKS_PEOPLE}`;

export const SUPPORT_ES = 'Gobierno de Misiones · Instituto de Artes Audiovisuales de Misiones (IAAviM)';
export const SUPPORT_EN = 'Government of Misiones · Instituto de Artes Audiovisuales de Misiones (IAAviM)';
