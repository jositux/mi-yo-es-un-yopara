import Lightbox from '@/components/Lightbox';
import Slider from '@/components/Slider';
import { Footer, Nav, Poster, Section, Support, Teaser } from '@/components/ui';
import { Mask, Scrub } from '@/components/Words';
import { EMAIL, PHONE, POSTER_V, reelSlides } from '@/lib/data';

type Lang = 'es' | 'en';

const T = {
  es: {
    top: 'Sponsors · Mi yo es un yopará · 2026',
    kicker: 'Sponsors · 2027–2028',
    h1a: 'Sé parte de',
    intro:
      'Un cortometraje de género fantástico hecho en Oberá, Misiones, Argentina, que estrena en mayo de 2027 y recorre festivales internacionales durante 2027 y 2028. Buscamos marcas que nos acompañen en esa etapa.',
    meta: [['Aporte', 'USD 2.000'], ['Presencia', '2 años'], ['Estreno', 'Mayo 2027'], ['Circuito', 'Festivales 2027–2028']],
    support: 'Con el apoyo del Instituto de Artes Audiovisuales de Misiones (IAAviM) · Gobierno de Misiones',
    poster: 'Afiche oficial',
    s1: 'Propuesta', h1: 'Paquete sponsor', price: 'USD 2.000',
    priceNote: 'Aporte único. Dos años de presencia de tu marca junto a la película.',
    inc: [
      ['Web · 2 años', 'Presencia corporativa en el sitio', 'Tu logo con link en el sitio oficial del cortometraje y en la página de prensa, durante dos años.'],
      ['Película', 'Créditos del cortometraje', 'Tu marca en los créditos finales, que acompañan cada proyección: el estreno y todo el circuito de festivales.'],
      ['Gráfica', 'Afiches', 'Tu logo en los afiches oficiales, en versión impresa y digital.'],
      ['Gráfica', 'Flyers', 'Tu logo en los flyers de difusión del estreno y de las proyecciones en festivales.'],
      ['Redes sociales', 'Facebook, Instagram y TikTok', 'Menciones y etiquetas a tu marca en las publicaciones del cortometraje en Facebook, Instagram y TikTok: teaser, estreno y novedades del circuito de festivales.'],
      ['Mercados', 'Eventos de mercado', 'Tu marca en los materiales del proyecto en mercados audiovisuales y encuentros de la industria donde se presente el cortometraje.'],
    ],
    s2: 'Destino', h2: 'Para qué es el aporte',
    lead2: 'El cortometraje está terminado. El aporte se destina a que la obra llegue al público y a los festivales: su promoción, los traslados y la producción de cada presentación.',
    p2: 'Traslados del equipo y de la obra a estrenos y festivales; producción de las presentaciones in situ, como la instalación del altar Kurusú Jegua y experiencias para el público; inscripciones y envíos a festivales internacionales; diseño e impresión de afiches y flyers; difusión del estreno y del teaser, y materiales de prensa.',
    s3: 'Recorrido', h3: 'Dónde va a estar tu marca',
    time: [
      ['Mayo 2027', 'Estreno', 'Primera proyección pública del cortometraje.'],
      ['2027', 'Circuito de festivales internacionales', 'Postulación a festivales de cortometraje, animación y nuevos medios.'],
      ['2028', 'Continuidad del circuito de festivales', 'Proyecciones, muestras y difusión en el segundo año.'],
      ['2027 – 2028', 'Sitio web oficial', 'Tu logo y link presentes durante los dos años.'],
      ['2027 – 2028', 'Redes sociales', 'Menciones en Facebook, Instagram y TikTok durante la difusión del cortometraje.'],
      ['2027 – 2028', 'Mercados audiovisuales', 'Presentación del cortometraje en mercados y encuentros de la industria.'],
    ],
    s4: 'La obra',
    lead4: 'En la Triple Frontera, donde las palabras se mezclan, las pieles se vuelven territorio. Sobre ellas circulan los apyká, criaturas de madera que reciben el lenguaje y lo transmiten. Un viaje sensorial por una identidad mestiza.',
    p4: 'Cortometraje de 14:44 min que cruza animación e imagen real, basado en el poema de Cristino Bogado. Dirigido por Josi Guaimas y hecho en Oberá, Misiones, con un equipo de 25 personas.',
    teaser: 'Teaser oficial',
    press: 'Más información para prensa:',
    s5: 'Director',
    bio: 'Artista e ingeniero de software. Trabaja entre el arte y la tecnología: cortometrajes animados, instalaciones interactivas y experiencias inmersivas. Junto a sus equipos recibió los premios India Catalina, Interactive Media Awards, Horizon Interactive Awards, Plataforma Futuro, el Sello Buen Diseño Argentino, y mostró sus proyectos en La Marca Original (CCK), el Creative Commons Global Summit (Portugal) y el festival Narrar el Futuro (Colombia).',
    s6: 'Contacto', h6: 'Sumate como sponsor',
    lead6: 'Escribinos y te enviamos el detalle de piezas, medidas de logo y la propuesta formal.',
    cta: 'Quiero ser sponsor',
    subject: 'Sponsor Mi yo es un yopará',
    foot: 'Mi yo es un yopará · Josi Guaimas · Hecho en Oberá, Misiones',
    lb: { close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' },
  },
  en: {
    top: 'Sponsors · Mi yo es un yopará · 2026',
    kicker: 'Sponsors · 2027–2028',
    h1a: 'Be part of',
    intro:
      'A fantasy short film made in Oberá, Misiones, Argentina. It premieres in May 2027 and tours international festivals throughout 2027 and 2028. We are looking for brands to join us on this journey.',
    meta: [['Contribution', 'USD 2,000'], ['Visibility', '2 years'], ['Premiere', 'May 2027'], ['Circuit', 'Festivals 2027–2028']],
    support: 'Supported by the Instituto de Artes Audiovisuales de Misiones (IAAviM) · Government of Misiones',
    poster: 'Official poster',
    s1: 'Proposal', h1: 'Sponsor package', price: 'USD 2,000',
    priceNote: 'One-time contribution. Two years of brand visibility alongside the film.',
    inc: [
      ['Web · 2 years', 'Corporate presence on the website', 'Your logo, linked to your site, on the film’s official website and press page for two years.'],
      ['Film', 'End credits', 'Your brand in the end credits, seen at every screening: the premiere and the entire festival circuit.'],
      ['Print & digital', 'Posters', 'Your logo on the official posters, in print and digital versions.'],
      ['Print & digital', 'Flyers', 'Your logo on the flyers promoting the premiere and festival screenings.'],
      ['Social media', 'Facebook, Instagram and TikTok', 'Mentions and tags of your brand in the film’s posts on Facebook, Instagram and TikTok: teaser, premiere and festival news.'],
      ['Markets', 'Film market events', 'Your brand on the project’s materials at film markets and industry events where the short is presented.'],
    ],
    s2: 'Use of funds', h2: 'What the contribution supports',
    lead2: 'The film is finished. The contribution goes to bringing the work to audiences and festivals: promotion, travel and the production of each screening.',
    p2: 'Travel for the team and the work to premieres and festivals; on-site production of each presentation, such as installing the Kurusú Jegua altar and experiences for the audience; international festival submissions; poster and flyer design and printing; promotion of the premiere and the teaser, and press materials.',
    s3: 'Roadmap', h3: 'Where your brand will be seen',
    time: [
      ['May 2027', 'Premiere', 'The film’s first public screening.'],
      ['2027', 'International festival circuit', 'Submissions to short film, animation and new media festivals.'],
      ['2028', 'Festival circuit continues', 'Screenings, exhibitions and promotion in the second year.'],
      ['2027 – 2028', 'Official website', 'Your logo and link visible for two full years.'],
      ['2027 – 2028', 'Social media', 'Mentions on Facebook, Instagram and TikTok throughout the film’s promotion.'],
      ['2027 – 2028', 'Film markets', 'The short presented at film markets and industry events.'],
    ],
    s4: 'The film',
    lead4: 'In the Triple Frontier, where words blend, skins become territory. Across them move the apyká, wooden creatures that receive language and pass it on. A sensory journey through a mestizo identity.',
    p4: 'A 14:44-minute short film combining animation and live action, based on the poem by Paraguayan writer Cristino Bogado. Directed by Josi Guaimas and made in Oberá, Misiones, with a team of 25 people.',
    teaser: 'Official teaser',
    press: 'More information for the press:',
    s5: 'Director',
    bio: 'Artist and software engineer. He works between art and technology: animated short films, interactive installations and immersive experiences. With his teams he has received the India Catalina, Interactive Media Awards, Horizon Interactive Awards and Plataforma Futuro awards and the Sello Buen Diseño Argentino, and has shown his projects at La Marca Original (CCK), the Creative Commons Global Summit (Portugal) and the Narrar el Futuro festival (Colombia).',
    s6: 'Contact', h6: 'Become a sponsor',
    lead6: 'Write to us and we will send you the full list of materials, logo specifications and the formal proposal.',
    cta: 'I want to be a sponsor',
    subject: 'Sponsorship — Mi yo es un yopará',
    foot: 'Mi yo es un yopará · Josi Guaimas · Made in Oberá, Misiones, Argentina',
    lb: { close: 'Close', prev: 'Previous', next: 'Next' },
  },
} as const;

export default function SponsorsPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}`;
  return (
    <div lang={lang} className="inner">
      <Nav active="sponsors" lang={lang} esHref="/sponsors" enHref="/en/sponsors" />

      <div className="sheet paper">
        <header className="cover">
          <div className="cover-txt">
            <Mask as="h1">
              <span className="pre">{t.h1a}</span> Mi yo es un <span className="t2">yopará</span>
            </Mask>
            <p className="cover-intro rv">{t.intro}</p>
            <dl className="meta stg lines">
              {t.meta.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="rv">
              <Support label={lang === 'es' ? 'Con el apoyo de' : 'Supported by'} />
            </div>
          </div>
          <div className="cover-fig">
            <Poster src={POSTER_V} caption={t.poster} />
          </div>
        </header>

        <main>
          <Section n="01" label={t.s1}>
            <Mask>{t.h1}</Mask>
            <div className="price">
              <strong>{t.price}</strong>
              <span>{t.priceNote}</span>
            </div>
            <div className="inc stg">
              {t.inc.map(([tag, title, text]) => (
                <div key={title}>
                  <i>{tag}</i>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section n="02" label={t.s2}>
            <div className="txt">
              <Mask>{t.h2}</Mask>
              <Scrub className="lead">{t.lead2}</Scrub>
              <p className="rv">{t.p2}</p>
            </div>
          </Section>

          <Section n="03" label={t.s3}>
            <Mask>{t.h3}</Mask>
            <ul className="time stg">
              {t.time.map(([when, what, note]) => (
                <li key={when + what}>
                  <b>{when}</b>
                  <span>
                    {what}
                    <small>{note}</small>
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section n="04" label={t.s4}>
            <div className="txt">
              <Mask>Mi yo es un yopará</Mask>
              <Scrub className="lead">{t.lead4}</Scrub>
              <p className="rv">{t.p4}</p>
            </div>
            <div className="teaser-in">
              <Teaser title={t.teaser} lang={lang} />
            </div>
            <Slider
              inset
              labels={lang === 'es' ? { prev: 'Anterior', next: 'Siguiente', of: 'de', unit: 'fotogramas' } : { prev: 'Previous', next: 'Next', of: 'of', unit: 'stills' }}
              slides={reelSlides(lang)}
            />
            <p className="note rv press-link">
              {t.press}{' '}
              <a className="ln" href={lang === 'es' ? '/prensa' : '/en/press'}>{lang === 'es' ? 'miyoesunyopara.com/prensa' : 'miyoesunyopara.com/en/press'}</a>
            </p>
          </Section>

          <Section n="05" label={t.s5}>
            <div className="txt">
              <Mask>Josi Guaimas</Mask>
              <p className="rv">{t.bio}</p>
            </div>
          </Section>

          <Section n="06" label={t.s6}>
            <Mask>{t.h6}</Mask>
            <p className="lead rv">{t.lead6}</p>
            <div className="rv">
              <a className="btn btn-tierra cta-big" href={mail}>
                {t.cta}
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <p className="contact-line rv">
              Josi Guaimas · <a className="ln" href={mail}>{EMAIL}</a> · {PHONE}
            </p>
          </Section>
          <div className="sheet-end" />
        </main>
      </div>

      <Footer lang={lang} />
      <Lightbox labels={t.lb} />
    </div>
  );
}
