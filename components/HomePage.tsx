import Link from 'next/link';
import Lightbox from '@/components/Lightbox';
import { RevealOnScroll, ScrubText } from '@/components/ScrollFx';
import Slider, { type Slide } from '@/components/Slider';
import TeaserButton, { PlayIcon } from '@/components/TeaserButton';
import { LOGO, Nav, Support } from '@/components/ui';
import { CREDITS, STILLS, THANKS } from '@/lib/data';

type Lang = 'es' | 'en';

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
const ORDER: string[] = [
  'retrato-en-el-altar', 'animales-sobre-la-piel', 'manada', 'cruz-de-neon', 'bandera-micelio', 'chipa', 'coati',
  'la-muneca', 'criatura-sobre-la-piel', 'rosarios-de-chipa', 'tatu', 'mascara-en-el-desierto', 'bolsos-con-mandioca',
  'yaguarete', 'nina-en-el-altar', 'almidon', 'tortugas', 'yuyos-en-el-altar', 'filamentos-de-luz', 'pecari',
  'mandarina', 'maiz', 'bolsos', 'patita', 'manito',
];
const slides = (lang: Lang): Slide[] =>
  ORDER.map((k) => {
    if (NEW[k]) return { src: `/img/stills/${k}.jpg`, cap: NEW[k][lang === 'es' ? 0 : 1] };
    const s = STILLS[k as keyof typeof STILLS];
    return { src: s.src, cap: lang === 'es' ? s.es : s.en };
  });

// Créditos en inglés (los nombres no cambian)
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
  'Asistente de producción': 'Production assistant',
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

const LEAD_ROLES = ['Guion y dirección', 'Poema y voz en off', 'Producción general'];
const LEAD = LEAD_ROLES.map((r) => CREDITS.find(([role]) => role === r)!).filter(Boolean);
const MUSIC = CREDITS.filter(([role]) => role.startsWith('Música'));
const TEAM = CREDITS.filter(([role]) => !LEAD_ROLES.includes(role) && !role.startsWith('Música'));

const T = {
  es: {
    credit: 'Un ensayo audiovisual de Josi Guaimas',
    based: 'Basado en el poema homónimo de Cristino Bogado',
    teaser: 'Ver teaser',
    press: 'Press kit',
    poemAlt: 'La niña en el Kurusú Jegua',
    lines: ['Mi Yo es un Yopará de española balbuceante y guaraní guarango.', 'Es una comida verbal, una oración gastronómica.'],
    aside: ['Oberá, Misiones', 'Triple Frontera'],
    story:
      'Donde las lenguas se mezclan una piel se vuelve territorio y pequeñas criaturas de madera despiertan sobre ella.',
    storyP:
      'Un viaje sensorial por una identidad hecha de mezclas. Animación e imagen real, guaraní, español, portugués y otras lenguas: el yopará convertido en paisaje.',
    reel: { label: 'Fotogramas', prev: 'Anterior', next: 'Siguiente', of: 'de', unit: 'fotogramas' },
    dividerAlt: 'Yaguareté Apyká sobre la piel',
    watch: 'Ver teaser',
    creditsLabel: 'Créditos',
    thanks: 'Agradecimientos especiales',
    dedic: 'Dedicado a mamá y papá.',
    ficha: [
      ['Duración', '14:44 min'],
      ['Técnica', 'Animación e imagen real'],
      ['Idiomas', 'Guaraní, español, portugués y otros idiomas'],
      ['Origen', 'Oberá, Misiones, Argentina'],
      ['Estreno', 'Mayo 2027'],
      ['Circuito', 'Festivales internacionales 2027–2028'],
    ],
    support: 'Con el apoyo de',
    made: 'Hecho en Oberá, Misiones, Argentina.',
    ctaPress: 'Press kit completo',
    ctaSponsor: 'Ser sponsor',
    sponsorHref: '/sponsors',
    lb: { close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' },
  },
  en: {
    credit: 'An audiovisual essay by Josi Guaimas',
    based: 'Based on the poem of the same name by Cristino Bogado',
    teaser: 'Watch the teaser',
    press: 'Press kit',
    poemAlt: 'The girl at the Kurusú Jegua',
    lines: ['My Self is a Yopará of stammering Spanish and rough Guaraní.', 'It is a verbal meal, a gastronomic prayer.'],
    aside: ['Oberá, Misiones', 'Triple Frontier'],
    story: 'Where languages blend, skin becomes territory and small wooden creatures awaken upon it.',
    storyP:
      'A sensory journey through an identity made of mixtures. Animation and live action, Guaraní, Spanish, Portuguese and other languages: yopará turned into landscape.',
    reel: { label: 'Stills', prev: 'Previous', next: 'Next', of: 'of', unit: 'stills' },
    dividerAlt: 'Apyká jaguar on the skin',
    watch: 'Watch the teaser',
    creditsLabel: 'Credits',
    thanks: 'Special thanks',
    dedic: 'Dedicated to Mom and Dad.',
    ficha: [
      ['Running time', '14:44 min'],
      ['Technique', 'Animation and live action'],
      ['Languages', 'Guaraní, Spanish, Portuguese and other languages'],
      ['Origin', 'Oberá, Misiones, Argentina'],
      ['Premiere', 'May 2027'],
      ['Circuit', 'International festivals 2027–2028'],
    ],
    support: 'Supported by',
    made: 'Made in Oberá, Misiones, Argentina.',
    ctaPress: 'Press kit (Spanish)',
    ctaSponsor: 'Become a sponsor',
    sponsorHref: '/en/sponsors',
    lb: { close: 'Close', prev: 'Previous', next: 'Next' },
  },
};

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

export default function HomePage({ lang = 'es' }: { lang?: Lang }) {
  const t = T[lang];
  const role = (r: string) => (lang === 'es' ? r : ROLE_EN[r] ?? r);
  const name = (n: string) => (lang === 'es' ? n : NAME_EN[n] ?? n);

  return (
    <div className="home" lang={lang}>
      <Nav active="home" home lang={lang} esHref="/" enHref="/en" />

      {/* APERTURA */}
      <header className="open">
        <div className="frame frame-open">
          <video className="frame-media h-video" autoPlay muted loop playsInline preload="auto" poster="/img/hero-poster.jpg">
            <source src="/video/hero-loop.mp4" type="video/mp4" />
          </video>
          <h1 className="open-logo">
            <img src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} />
          </h1>
        </div>
        <div className="open-bottom">
          <p className="credit">
            {t.credit}
            <span>{t.based}</span>
          </p>
          <div className="actions">
            <TeaserButton className="btn btn-light">
              <PlayIcon /> {t.teaser}
            </TeaserButton>
            <Link href="/prensa" className="btn">{t.press}</Link>
          </div>
        </div>
        <a href="#poema" className="scroll-cue" aria-label={lang === 'es' ? 'Bajar' : 'Scroll down'}>
          <span />
        </a>
      </header>

      {/* POEMA: verso en amarillo, segunda línea en blanco */}
      <section className="poem" id="poema" data-reveal>
        <div className="frame frame-iris">
          <img className="frame-media" src="/img/stills/nina-en-el-altar.jpg" alt={t.poemAlt} loading="lazy" />
        </div>
        <blockquote className="poem-lines">
          <p className="line" data-reveal style={d(500)}>{t.lines[0]}</p>
          <p className="line line-b" data-reveal style={d(1500)}>{t.lines[1]}</p>
          <cite data-reveal style={d(2300)}>Cristino Bogado</cite>
        </blockquote>
      </section>

      {/* STORYLINE */}
      <section className="story">
        <aside data-reveal>
          <b>14:44 min</b>
          {t.aside[0]}
          <br />
          {t.aside[1]}
        </aside>
        <ScrubText>{t.story}</ScrubText>
        <p data-reveal style={d(200)}>{t.storyP}</p>
      </section>



      {/* TEASER */}
      <section className="teaser" data-reveal>
        <div className="teaser-head">
          <h2>Teaser</h2>
          <span>30 s</span>
        </div>
        <TeaserButton className="screen" ariaLabel={t.watch}>
          <img src="/img/stills/dunas-al-anochecer.jpg" alt="" loading="lazy" />
          <i><PlayIcon size={22} /></i>
        </TeaserButton>
      </section>

      {/* FOTOGRAMAS */}
      <section className="reel" aria-label={t.reel.label} data-reveal>
        <Slider slides={slides(lang)} labels={t.reel} />
      </section>

      {/* DIVISOR */}
      <figure className="divider" data-reveal>
        <img src="/img/stills/criatura-sobre-la-piel.jpg" alt={t.dividerAlt} loading="lazy" />
      </figure>

      {/* CRÉDITOS FINALES */}
      <section className="credits" aria-label={t.creditsLabel}>
        <img data-reveal className="credits-logo" src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} loading="lazy" />

        <dl className="lead-cr">
          {LEAD.map(([r, n], i) => (
            <div key={r} data-reveal style={d(i * 180)}><dt>{role(r)}</dt><dd>{name(n)}</dd></div>
          ))}
        </dl>

        <dl className="team">
          {TEAM.map(([r, n], i) => (
            <div key={r} data-reveal style={d((i % 4) * 90)}><dt>{role(r)}</dt><dd>{name(n)}</dd></div>
          ))}
        </dl>

        <dl className="team music">
          {MUSIC.map(([r, n], i) => {
            // El nombre con el mismo tamaño que el resto del equipo; el detalle (temas, licencias) más chico
            const full = name(n);
            const cut = [full.indexOf(' · '), full.indexOf('. ')].filter((x) => x > 0).sort((x, y) => x - y)[0];
            const main = cut ? full.slice(0, cut + (full[cut] === '.' ? 1 : 0)) : full;
            const rest = cut ? full.slice(cut + (full[cut] === '.' ? 2 : 3)) : '';
            return (
              <div key={r} data-reveal style={d(i * 90)}>
                <dt>{role(r)}</dt>
                <dd>
                  {main}
                  {rest && <small>{rest}</small>}
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="thanks" data-reveal>
          <h3>{t.thanks}</h3>
          <ul>
            {THANKS.split(' · ').map((n) => (
              <li key={n}>{lang === 'en' ? n.replace('Familia Antar por el Kurusú Jegua', 'Antar family, for the Kurusú Jegua') : n}</li>
            ))}
          </ul>
        </div>

        <p className="dedic" data-reveal>{t.dedic}</p>

        <dl className="ficha" data-reveal>
          {t.ficha.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <div data-reveal>
          <Support label={t.support} />
        </div>
        <p className="made">
          {t.made} <Link href={lang === 'es' ? '/preguntas' : '/en/faq'}>{lang === 'es' ? 'Preguntas frecuentes' : 'FAQ'}</Link>
        </p>

        <div className="cta">
          <Link href="/prensa" className="btn">{t.ctaPress}</Link>
          <Link href={t.sponsorHref} className="btn">{t.ctaSponsor}</Link>
        </div>
      </section>

      <RevealOnScroll />
      <Lightbox labels={t.lb} />
    </div>
  );
}
