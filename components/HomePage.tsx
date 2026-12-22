import Link from 'next/link';
import HomeFx from '@/components/HomeFx';
import Lightbox from '@/components/Lightbox';
import Particles from '@/components/Particles';
import { Mask, Scrub } from '@/components/Words';
import { LOGO, Nav, Support } from '@/components/ui';
import { NAME_EN, ROLE_EN, thanksEn } from '@/lib/credits-en';
import { FAQ_EN, FAQ_ES } from '@/lib/faq';
import { CREDITS, reelSlides, SITE_URL, TEASER_MP4, TEASER_POSTER, THANKS, THANKS_ORGS, thumb } from '@/lib/data';

type Lang = 'es' | 'en';

const ORGS = THANKS_ORGS.split(' · ').length;
const LEAD_ROLES = ['Guion y dirección', 'Poema y voz en off', 'Producción general'];
const LEAD = LEAD_ROLES.map((r) => CREDITS.find(([role]) => role === r)!).filter(Boolean);
const MUSIC = CREDITS.filter(([role]) => role.startsWith('Música'));
const TEAM = CREDITS.filter(([role]) => !LEAD_ROLES.includes(role) && !role.startsWith('Música'));

/** Miniatura decorativa dentro de la frase del storyline (fotogramas ya publicados). */
const Thumb = ({ src }: { src: string }) => (
  <span className="thumb" aria-hidden="true">
    <img src={src} alt="" loading="lazy" decoding="async" width={960} height={540} />
  </span>
);
const TH = {
  ordem: '/img/t/mi-yo-es-un-yopara-prensa-14-ordem-e-progresso.jpg',
  animales: '/img/t/animales-sobre-la-piel.jpg',
  manada: '/img/t/mi-yo-es-un-yopara-prensa-05-apyka-en-manada.jpg',
  tatu: '/img/t/mi-yo-es-un-yopara-prensa-11-tatu-de-madera.jpg',
};

const T = {
  es: {
    credit: 'Un ensayo audiovisual de Josi Guaimas',
    based: 'Basado en el poema homónimo de Cristino Bogado',
    creditMob: 'Dirigido por Josi Guaimas',
    basedMob: 'Basado en el poema de Cristino Bogado',
    teaser: 'Ver teaser',
    down: 'Bajar',
    sound: 'Sonido del teaser',
    enlarge: 'Agrandar',
    lines: ['Mi Yo es un Yopará de española balbuceante y guaraní guarango.', 'Es una comida verbal, una oración gastronómica.'],
    aside: ['Oberá, Misiones, AR', 'Triple Frontera'],
    story: (
      <>
        Donde las palabras <Thumb src={TH.ordem} /> se mezclan, <Thumb src={TH.animales} /> <em>las pieles se vuelven territorio.</em> Sobre ellas circulan{' '}
        <em>los apyká,</em> <Thumb src={TH.manada} /> criaturas de madera que reciben el lenguaje <Thumb src={TH.tatu} /> y lo transmiten.
      </>
    ),
    storyP:
      'Un viaje sensorial por una identidad mestiza. Entre animación e imagen real, en guaraní, español, portugués y otras voces, el yopará se hace visible.',
    reel: { label: 'Fotogramas', of: 'de', unit: 'fotogramas' },
    dividerAlt: 'Yaguareté Apyká sobre la piel',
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
    faq: {
      title: 'Preguntas frecuentes',
      lead: 'Lo esencial sobre Mi yo es un yopará: qué es, de qué trata, cuándo se estrena y cómo acompañarlo.',
      more: 'Para más información, imágenes y créditos completos, visitá',
      press: 'Prensa',
      pressHref: '/prensa',
      url: '/#preguntas',
    },
    lb: { close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' },
  },
  en: {
    credit: 'An audiovisual essay by Josi Guaimas',
    based: 'Based on the poem of the same name by Cristino Bogado',
    creditMob: 'Directed by Josi Guaimas',
    basedMob: 'Based on the poem by Cristino Bogado',
    teaser: 'Watch teaser',
    down: 'Scroll down',
    sound: 'Teaser sound',
    enlarge: 'Enlarge',
    lines: ['My Self is a Yopará of stammering Spanish and rough Guaraní.', 'It is a verbal meal, a gastronomic prayer.'],
    aside: ['Oberá, Misiones, AR', 'Triple Frontier'],
    story: (
      <>
        Where words <Thumb src={TH.ordem} /> blend, <Thumb src={TH.animales} /> <em>skins become territory.</em> Across them move <em>the apyká,</em>{' '}
        <Thumb src={TH.manada} /> wooden creatures that receive language <Thumb src={TH.tatu} /> and pass it on.
      </>
    ),
    storyP:
      'A sensory journey through a mestizo identity. Between animation and live action, in Guaraní, Spanish, Portuguese and other voices, yopará becomes visible.',
    reel: { label: 'Stills', of: 'of', unit: 'stills' },
    dividerAlt: 'Apyká jaguar on the skin',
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
    faq: {
      title: 'Frequently asked questions',
      lead: 'The essentials about Mi yo es un yopará: what it is, what it is about, when it premieres and how to support it.',
      more: 'For more information, images and full credits, see',
      press: 'Press',
      pressHref: '/en/press',
      url: '/en#preguntas',
    },
    lb: { close: 'Close', prev: 'Previous', next: 'Next' },
  },
};

const PlayTri = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 1l9 5-9 5z" fill="currentColor" />
  </svg>
);

export default function HomePage({ lang = 'es' }: { lang?: Lang }) {
  const t = T[lang];
  const role = (r: string) => (lang === 'es' ? r : ROLE_EN[r] ?? r);
  const name = (n: string) => (lang === 'es' ? n : NAME_EN[n] ?? n);
  const slides = reelSlides(lang);
  const faq = lang === 'es' ? FAQ_ES : FAQ_EN;
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    url: `${SITE_URL}${t.faq.url}`,
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <div className="home" lang={lang}>
      <Nav active="home" home lang={lang} esHref="/" enHref="/en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* 1. APERTURA */}
      <header className="open">
        <video className="h-video" autoPlay muted loop playsInline preload="auto" poster="/img/hero-poster.jpg">
          <source src="/video/hero-loop-mobile.mp4" type="video/mp4" media="(max-width: 700px) and (orientation: portrait)" />
          <source src="/video/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="hero-glow" aria-hidden="true" />
        <Particles className="dust dust-hero" glow={1.25} />
        <div className="open-in">
          <h1>
            <img src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} />
          </h1>
          <p className="credit">
            <b className="desk">{t.credit}</b>
            <b className="mob">{t.creditMob}</b>
            <span className="desk">{t.based}</span>
            <span className="mob">{t.basedMob}</span>
          </p>
          <span className="tz-slot">
            {/* En pantallas táctiles la miniatura es fija; en las demás la cubre el marco que crece */}
            <a className="tz-mini" href="#teaser" data-track="ver_teaser">
              <img src={TEASER_POSTER} alt="" width={1920} height={1080} />
              <span>
                <PlayTri /> {t.teaser}
              </span>
            </a>
          </span>
        </div>
        <a href="#teaser" className="cue" aria-label={t.down} />
      </header>

      {/* 2. TEASER: nace en la apertura y crece con el scroll hasta ocupar todo el ancho */}
      <section className="tz" id="teaser">
        <div className="tz-stick" />
        <div className="tz-frame">
          <video muted playsInline loop preload="metadata" poster={TEASER_POSTER} title="Mi yo es un yopará — Teaser">
            <source src={TEASER_MP4} type="video/mp4" />
          </video>
          <div className="tz-label">
            <h2>Teaser</h2>
            <span>30 s</span>
          </div>
          <div className="tz-btns">
            <button type="button" className="tz-full" aria-label={`${t.enlarge} teaser`} data-track="teaser_agrandar">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M11 2h5v5M16 2l-5.5 5.5M7 16H2v-5M2 16l5.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{t.enlarge}</span>
            </button>
            <button type="button" className="tz-sound" aria-pressed="false" aria-label={t.sound}>
              <svg className="off" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                <path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" strokeWidth="1.6" fill="none" />
              </svg>
              <svg className="on" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="1.6" fill="none" />
              </svg>
            </button>
          </div>
          <a className="tz-cta" href="#teaser" data-track="ver_teaser">
            <PlayTri /> {t.teaser}
          </a>
        </div>
      </section>

      {/* 3. POEMA */}
      <section className="poem" id="poema">
        <blockquote>
          <Scrub>{t.lines[0]}</Scrub>
          <Scrub>{t.lines[1]}</Scrub>
          <cite className="rv">Cristino Bogado</cite>
        </blockquote>
      </section>

      {/* 4. STORYLINE */}
      <section className="story">
        <aside className="story-meta rv">
          <b>14:44 min</b>
          <span>{t.aside[0]}</span>
          <span>{t.aside[1]}</span>
        </aside>
        <Scrub className="story-big">{t.story}</Scrub>
        <p className="story-p rv">{t.storyP}</p>
      </section>

      {/* 5. FOTOGRAMAS: la sección se ancla y el scroll recorre la tira en horizontal */}
      <section className="reel-pin" aria-label={t.reel.label}>
        <div className="reel-stick">
          <div className="sl-track" aria-label={t.reel.unit}>
            {slides.map((s) => (
              <figure key={s.src} className="sl-item">
                <a className="ph" href={s.src} data-lb data-cap={s.cap}>
                  <img src={thumb(s.src)} alt={s.cap} loading="lazy" decoding="async" width={960} height={540} draggable={false} />
                </a>
                <figcaption>{s.cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="sl-bar">
            <p className="sl-count">
              <b>1–2</b> {t.reel.of} {slides.length} {t.reel.unit}
            </p>
            <a href="#divisor" className="reel-down" aria-label={t.down}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M9 2v13M3.5 9.5L9 15l5.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* 6. DIVISOR */}
      <figure className="divider" id="divisor">
        <img src="/img/stills/criatura-sobre-la-piel.jpg" alt={t.dividerAlt} loading="lazy" decoding="async" width={1672} height={941} />
      </figure>

      {/* 7. CRÉDITOS FINALES Y CIERRE */}
      <section className="credits" aria-label={t.creditsLabel}>
        <div className="credits-in">
          <img className="credits-logo rv" src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} loading="lazy" />

          <dl className="lead">
            {LEAD.map(([r, n]) => (
              <div key={r} className="rv">
                <dt>{role(r)}</dt>
                <dd>{name(n)}</dd>
              </div>
            ))}
          </dl>

          <dl className="rows stg lines">
            {TEAM.map(([r, n]) => (
              <div key={r}>
                <dt>{role(r)}</dt>
                <dd>{name(n)}</dd>
              </div>
            ))}
          </dl>

          <dl className="rows music stg lines">
            {MUSIC.map(([r, n]) => {
              // El nombre con el mismo tamaño que el resto; el detalle (temas, licencias) más chico
              const full = name(n);
              const cut = [full.indexOf(' · '), full.indexOf('. ')].filter((x) => x > 0).sort((x, y) => x - y)[0];
              const main = cut ? full.slice(0, cut + (full[cut] === '.' ? 1 : 0)) : full;
              const rest = cut ? full.slice(cut + (full[cut] === '.' ? 2 : 3)) : '';
              return (
                <div key={r}>
                  <dt>{role(r)}</dt>
                  <dd>
                    {main}
                    {rest && <small>{rest}</small>}
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="thanks">
            <Mask as="h3">{t.thanks}</Mask>
            <ul className="stg">
              {THANKS.split(' · ').map((n, i, all) => (
                <li key={n} className={i < ORGS ? 'org' : undefined}>
                  {lang === 'en' ? thanksEn(n) : n}
                  {i >= ORGS && i < all.length - 1 && <span className="sep-m">, </span>}
                </li>
              ))}
            </ul>
          </div>

          <Mask as="p" className="dedic">{t.dedic}</Mask>

          <dl className="ficha stg lines">
            {t.ficha.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <section className="faq" id="preguntas" aria-labelledby="faq-t">
            <header className="faq-head">
              <Mask id="faq-t">{t.faq.title}</Mask>
              <p className="rv">{t.faq.lead}</p>
              <p className="faq-more rv">
                {t.faq.more} <Link href={t.faq.pressHref}>{t.faq.press}</Link>.
              </p>
            </header>
            <div className="faq-list stg">
              {faq.map(({ q, a }, i) => (
                <details key={q} open={i === 0}>
                  <summary>
                    {q}
                    <i aria-hidden="true" />
                  </summary>
                  <div className="faq-a">
                    <p>{a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          <div className="close">
            <Support label={t.support} />
          </div>
        </div>
      </section>

      <HomeFx />
      <Lightbox labels={t.lb} />
    </div>
  );
}
