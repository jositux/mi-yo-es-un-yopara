import type { Lang } from '@/lib/i18n';

/** Fotogramas de la película: archivo, título en cada idioma y orden de la galería. */

/** Miniatura liviana (960 px) para grillas y sliders; el original queda para el lightbox y la descarga. */
export const thumb = (src: string) => '/img/t/' + src.split('/').pop();

const img = (n: string, slug: string) => `/img/mi-yo-es-un-yopara-prensa-${n}-${slug}.jpg`;

type Still = { src: string; es: string; en: string };

const STILLS: Record<string, Still> = {
  yuyos: { src: img('01', 'yerbas-y-mortero'), es: 'Yuyos', en: 'Herbs' },
  mandarina: { src: img('02', 'mandarinas-y-chipas'), es: 'Mandarinas y coxinhas', en: 'Tangerines and coxinhas' },
  patita: { src: img('03', 'pata-de-madera-sobre-piel'), es: 'Patita de Yaguareté Apyká', en: 'Apyká jaguar paw' },
  piel: { src: img('04', 'piel-paisaje'), es: 'Piel paisaje', en: 'Skin landscape' },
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
  playmobil: { src: img('17', 'figura-en-el-desierto-de-piel'), es: 'Playmobil Mi Yo', en: 'Playmobil Mi Yo' },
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
export const reelSlides = (lang: Lang, dl?: string): Slide[] =>
  ORDER.map((k) => {
    if (NEW[k]) return { src: `/img/stills/${k}.jpg`, cap: NEW[k][lang === 'es' ? 0 : 1], dl };
    const s = STILLS[k];
    return { src: s.src, cap: lang === 'es' ? s.es : s.en, dl };
  });
