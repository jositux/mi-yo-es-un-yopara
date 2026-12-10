import Link from 'next/link';
import Lightbox from '@/components/Lightbox';
import { RevealOnScroll, ScrubText } from '@/components/ScrollFx';
import Slider, { type Slide } from '@/components/Slider';
import InlineTeaser from '@/components/InlineTeaser';
import TeaserButton, { PlayIcon } from '@/components/TeaserButton';
import { LOGO, Nav, Support } from '@/components/ui';
import { NAME_EN, ROLE_EN, thanksEn } from '@/lib/credits-en';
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


const LEAD_ROLES = ['Guion y dirección', 'Poema y voz en off', 'Producción general'];
const LEAD = LEAD_ROLES.map((r) => CREDITS.find(([role]) => role === r)!).filter(Boolean);
const MUSIC = CREDITS.filter(([role]) => role.startsWith('Música'));
const TEAM = CREDITS.filter(([role]) => !LEAD_ROLES.includes(role) && !role.startsWith('Música'));

const T = {
  es: {
    credit: 'Un ensayo audiovisual de Josi Guaimas',
    based: 'Basado en el poema homónimo de Cristino Bogado',
    creditMob: 'Dirigido por Josi Guaimas',
    basedMob: 'Basado en el poema de Cristino Bogado',
    teaser: 'Ver teaser',
    press: 'Press kit',
    poemAlt: 'La niña en el Kurusú Jegua',
    lines: ['Mi Yo es un Yopará de española balbuceante y guaraní guarango.', 'Es una comida verbal, una oración gastronómica.'],
    aside: ['Oberá, Misiones, AR', 'Triple Frontera'],
    story:
      'Donde las palabras se mezclan, las pieles se vuelven territorio. Sobre ellas circulan los apyká, criaturas de madera que reciben el lenguaje y lo transmiten.',
    storyP:
      'Un viaje sensorial por una identidad mestiza. Entre animación e imagen real, en guaraní, español, portugués y otras voces, el yopará se hace visible.',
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
    ctaPress: 'Press kit completo',
    ctaSponsor: 'Ser sponsor',
    sponsorHref: '/sponsors',
    lb: { close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' },
  },
  en: {
    credit: 'An audiovisual essay by Josi Guaimas',
    based: 'Based on the poem of the same name by Cristino Bogado',
    creditMob: 'Directed by Josi Guaimas',
    basedMob: 'Based on the poem by Cristino Bogado',
    teaser: 'Watch teaser',
    press: 'Press kit',
    poemAlt: 'The girl at the Kurusú Jegua',
    lines: ['My Self is a Yopará of stammering Spanish and rough Guaraní.', 'It is a verbal meal, a gastronomic prayer.'],
    aside: ['Oberá, Misiones, AR', 'Triple Frontier'],
    story: 'Where words blend, skins become territory. Across them move the apyká, wooden creatures that receive language and pass it on.',
    storyP:
      'A sensory journey through a mestizo identity. Between animation and live action, in Guaraní, Spanish, Portuguese and other voices, yopará becomes visible.',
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
    ctaPress: 'Full press kit',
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
            <source src="/video/hero-loop-mobile.mp4" type="video/mp4" media="(max-width: 700px) and (orientation: portrait)" />
            <source src="/video/hero-loop.mp4" type="video/mp4" />
          </video>
          <h1 className="open-logo">
            <img src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} />
          </h1>
        </div>
        <div className="open-bottom">
          <p className="credit">
            <b className="desk">{t.credit}</b>
            <b className="mob">{t.creditMob}</b>
            <span className="desk">{t.based}</span>
            <span className="mob">{t.basedMob}</span>
          </p>
          <div className="actions">
            <TeaserButton className="btn btn-light">
              <PlayIcon /> {t.teaser}
            </TeaserButton>
            <Link href={lang === 'es' ? '/prensa' : '/en/press'} className="btn">{t.press}</Link>
          </div>
        </div>
        <a href="#poema" className="scroll-cue" aria-label={lang === 'es' ? 'Bajar' : 'Scroll down'}>
          <span />
        </a>
      </header>

      {/* POEMA: verso en amarillo, segunda línea en blanco */}
      <section className="poem" id="poema" data-reveal>
        <div className="frame frame-iris">
          <img className="frame-media" src="/img/stills/nina-en-el-altar.jpg" alt={t.poemAlt} loading="lazy" decoding="async" width={1920} height={1069} />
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
      <section className="teaser" id="teaser" data-reveal>
        <div className="teaser-head">
          <h2>Teaser</h2>
          <span>30 s</span>
        </div>
        <InlineTeaser label={t.watch} />
      </section>

      {/* FOTOGRAMAS */}
      <section className="reel" aria-label={t.reel.label} data-reveal>
        <Slider slides={slides(lang)} labels={t.reel} />
      </section>

      {/* DIVISOR */}
      <figure className="divider" data-reveal>
        <img src="/img/stills/criatura-sobre-la-piel.jpg" alt={t.dividerAlt} loading="lazy" decoding="async" width={1672} height={941} />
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
              <li key={n}>{lang === 'en' ? thanksEn(n) : n}</li>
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
          <Link href={lang === 'es' ? '/preguntas' : '/en/faq'}>{lang === 'es' ? 'Preguntas frecuentes' : 'FAQ'}</Link>
        </p>

        <div className="cta">
          <Link href={lang === 'es' ? '/prensa' : '/en/press'} className="btn">{t.ctaPress}</Link>
          <Link href={t.sponsorHref} className="btn">{t.ctaSponsor}</Link>
        </div>
      </section>

      <RevealOnScroll />
      <Lightbox labels={t.lb} />
    </div>
  );
}
