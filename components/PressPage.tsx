import Lightbox from '@/components/Lightbox';
import Slider from '@/components/Slider';
import { Footer, Nav, Poster, Section, Support, Teaser } from '@/components/ui';
import { NAME_EN, ROLE_EN, thanksEn } from '@/lib/credits-en';
import {
  AUDIO_ALTAR, CREDITS, EMAIL, POSTER_H, POSTER_V, PRESS_GALLERY, STILLS, SUPPORT_EN, SUPPORT_ES, THANKS,
} from '@/lib/data';

type Lang = 'es' | 'en';

const T = {
  es: {
    poster: 'Afiche oficial',
    download: 'Descargar',
    intro:
      'Un ensayo audiovisual sobre la identidad mestiza de la Triple Frontera, en animación e imagen real, basado en el poema homónimo de Cristino Bogado.',
    meta: [['Dirección', 'Josi Guaimas'], ['Poema', 'Cristino Bogado'], ['Duración', '14:44 min'], ['País', 'Argentina']],
    support: 'Con el apoyo de',
    sTeaser: 'Teaser',
    teaser: 'Teaser oficial · 30 s',
    sSyn: 'Sinopsis',
    synH: 'Un yo hecho de lenguas mezcladas',
    synLead: (
      <>
        El yopará, la mezcla cotidiana de guaraní y español, es la metáfora de un yo mestizo y fragmentado, atravesado
        por las lenguas, los objetos y las memorias de la Triple Frontera. <em>Mi yo es un yopará</em> es un
        cortometraje experimental que cruza animación e imagen real para convertir ese poema en paisaje.
      </>
    ),
    synP: (
      <>
        Una cámara sobrevuela una Triple Frontera en miniatura. Surge una piel que se vuelve territorio, recorrida por
        figuras de madera apyká. Las banderas abren paso a un espacio donde los objetos cotidianos de frontera mutan en
        una criatura en metamorfosis. El viaje termina en imagen real: un Kurusú Jegua cubierto de chipas, collares de
        porotos y luces LED, donde una niña se balancea sobre un caballito de madera metafórico.
      </>
    ),
    sFicha: 'Ficha técnica',
    ficha: [
      ['Título', 'Mi yo es un yopará'],
      ['Año', '2026'],
      ['Duración', '14:44 min'],
      ['País', 'Argentina (Oberá, Misiones)'],
      ['Género', 'Experimental'],
      ['Técnica', 'Animación e imagen real'],
      ['Idiomas', 'Guaraní, español, portugués y otros idiomas'],
      ['Basado en', '“Mi yo es un yopará”, de Cristino Bogado'],
      ['Apoyo', 'Instituto de Artes Audiovisuales de Misiones (IAAviM) · Gobierno de Misiones'],
    ],
    sWork: 'La obra',
    workH: 'La Triple Frontera como cuerpo',
    work: [
      'El corto parte del poema del escritor paraguayo Cristino Bogado, donde el yopará funciona como metáfora de una identidad atravesada por varias lenguas y culturas. Sobre una piel que se vuelve paisaje avanzan los apyká, esculturas de madera catalogadas en el Museo del Barro de Asunción, que en la película dan origen al lenguaje.',
      'Los objetos del mercado de frontera —bolsos, almidón de mandioca, maíz, porotos, chipas— se mezclan y mutan hasta convertirse en criaturas: el yopará hecho materia. El cierre, filmado en imagen real, sitúa ese yo digital en un rito vivo de la región, el Kurusú Jegua.',
    ],
    quote: 'Mi Yo es un Yopará de española balbuceante y guaraní guarango.',
    sImg: 'Afiches e imágenes',
    postersH: 'Afiches',
    postersP: 'Afiche oficial en sus dos versiones, en JPG.',
    posterH: 'Afiche horizontal',
    posterV: 'Afiche vertical (800 × 1200 px):',
    downloadJpg: 'Descargar JPG',
    reel: { prev: 'Anterior', next: 'Siguiente', of: 'de', unit: 'fotogramas' },
    downloadJpgLower: 'descargar JPG',
    stillsH: 'Imágenes para prensa',
    zip: 'Descargar todo en ZIP',
    zipMeta: '18 imágenes · 4,3 MB',
    stillsP: (
      <>
        Fotogramas del cortometraje en JPG, libres para uso periodístico citando <em>Mi yo es un yopará</em>, de Josi
        Guaimas.
      </>
    ),
    sMusic: 'Música',
    track: 'Música del final',
    trackBy: 'Leandro Yahni · Música altar',
    trackP: 'Arpa paraguaya, cuerdas y coros sobre una polka deconstruida.',
    sDir: 'Director',
    bio: [
      'Artista e ingeniero de software, creció en la Triple Frontera, un territorio de cruces de lenguas, músicas y memorias que atraviesa su obra. Trabaja entre el arte y la tecnología: instalaciones interactivas, cortometrajes animados y experiencias inmersivas donde se cruzan el sonido, la visualidad 3D y la escritura poética. Su investigación explora las estéticas fronterizas, las hibridaciones tecnológicas y la decolonialidad, y su relación con el arte contemporáneo.',
      'Durante décadas organizó eventos vinculados a la cultura libre, dio conferencias y llevó sus trabajos a Estados Unidos, a varios países de Latinoamérica y a Europa. Es docente universitario y participa en proyectos comunitarios como El Mohán y la plataforma Filmar Música, y en grupos de investigación académica como Poéticas Ensayísticas Decoloniales. Es miembro de la agencia Interfaz.co y cofundador de Kube y su Conjunto. Junto a sus equipos recibió los premios India Catalina, Interactive Media Awards, Horizon Interactive Awards, Plataforma Futuro y el Sello Buen Diseño Argentino. Sus proyectos se mostraron en La Marca Original (CCK), el Creative Commons Global Summit (Portugal) y el festival Narrar el Futuro (Colombia).',
    ],
    sCred: 'Créditos',
    dedic: 'Dedicado a mamá y papá.',
    thanksH: 'Agradecimientos especiales',
    supportH: 'Con el apoyo de',
    supportList: SUPPORT_ES,
    made: 'Inspirado en nuestra querida Triple Frontera. Hecho en Oberá, Misiones, Argentina.',
    sContact: 'Contacto',
    lb: { close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' },
  },
  en: {
    poster: 'Official poster',
    download: 'Download',
    intro:
      'An audiovisual essay about the mixed identity of the Triple Frontier, in animation and live action, based on the poem of the same name by Cristino Bogado.',
    meta: [['Director', 'Josi Guaimas'], ['Poem', 'Cristino Bogado'], ['Running time', '14:44 min'], ['Country', 'Argentina']],
    support: 'Supported by',
    sTeaser: 'Teaser',
    teaser: 'Official teaser · 30 s',
    sSyn: 'Synopsis',
    synH: 'A self made of blended languages',
    synLead: (
      <>
        Yopará, the everyday blend of Guaraní and Spanish, is the metaphor for a mixed and fragmented self, shaped by
        the languages, objects and memories of the Triple Frontier. <em>Mi yo es un yopará</em> is an experimental
        short film that combines animation and live action to turn that poem into landscape.
      </>
    ),
    synP: (
      <>
        A camera glides over a miniature Triple Frontier. A skin emerges and becomes territory, crossed by wooden apyká
        figures. Flags give way to a space where everyday border objects mutate into a creature in metamorphosis. The
        journey ends in live action: a Kurusú Jegua covered in chipa bread, bean necklaces and LED lights, where a girl
        rocks on a metaphorical wooden horse.
      </>
    ),
    sFicha: 'Technical sheet',
    ficha: [
      ['Title', 'Mi yo es un yopará'],
      ['Year', '2026'],
      ['Running time', '14:44 min'],
      ['Country', 'Argentina (Oberá, Misiones)'],
      ['Genre', 'Experimental'],
      ['Technique', 'Animation and live action'],
      ['Languages', 'Guaraní, Spanish, Portuguese and other languages'],
      ['Based on', '“Mi yo es un yopará”, by Cristino Bogado'],
      ['Support', 'Instituto de Artes Audiovisuales de Misiones (IAAviM) · Government of Misiones'],
    ],
    sWork: 'The work',
    workH: 'The Triple Frontier as a body',
    work: [
      'The film starts from the poem by Paraguayan writer Cristino Bogado, in which yopará stands for an identity shaped by several languages and cultures. Across a skin that becomes landscape advance the apyká, wooden sculptures catalogued at the Museo del Barro in Asunción, which in the film give rise to language.',
      'Objects from the border market —bags, cassava starch, corn, beans, chipa bread— blend and mutate until they become creatures: yopará made matter. The ending, shot in live action, places that digital self within a living ritual of the region, the Kurusú Jegua.',
    ],
    quote: 'My Self is a Yopará of stammering Spanish and rough Guaraní.',
    sImg: 'Posters and images',
    postersH: 'Posters',
    postersP: 'The official poster in both versions, in JPG.',
    posterH: 'Horizontal poster',
    posterV: 'Vertical poster (800 × 1200 px):',
    downloadJpg: 'Download JPG',
    reel: { prev: 'Previous', next: 'Next', of: 'of', unit: 'stills' },
    downloadJpgLower: 'download JPG',
    stillsH: 'Press images',
    zip: 'Download all as ZIP',
    zipMeta: '18 images · 4.3 MB',
    stillsP: (
      <>
        Stills from the film in JPG, free for editorial use with credit to <em>Mi yo es un yopará</em>, by Josi
        Guaimas.
      </>
    ),
    sMusic: 'Music',
    track: 'Closing music',
    trackBy: 'Leandro Yahni · Music, altar',
    trackP: 'Paraguayan harp, strings and choirs over a deconstructed polka.',
    sDir: 'Director',
    bio: [
      'Artist and software engineer, he grew up in the Triple Frontier, a territory where languages, music and memories cross, and which runs through his work. He works between art and technology: interactive installations, animated short films and immersive experiences that bring together sound, 3D imagery and poetic writing. His research explores border aesthetics, technological hybridization and decoloniality, and their relationship with contemporary art.',
      'For decades he has organized free culture events, given talks and taken his work to the United States, several Latin American countries and Europe. He teaches at university level and takes part in community projects such as El Mohán and the Filmar Música platform, as well as academic research groups such as Poéticas Ensayísticas Decoloniales. He is a member of the agency Interfaz.co and co-founder of Kube y su Conjunto. With his teams he has received the India Catalina, Interactive Media Awards, Horizon Interactive Awards and Plataforma Futuro awards and the Sello Buen Diseño Argentino. His projects have been shown at La Marca Original (CCK), the Creative Commons Global Summit (Portugal) and the Narrar el Futuro festival (Colombia).',
    ],
    sCred: 'Credits',
    dedic: 'Dedicated to Mom and Dad.',
    thanksH: 'Special thanks',
    supportH: 'Supported by',
    supportList: SUPPORT_EN,
    made: 'Inspired by our beloved Triple Frontier. Made in Oberá, Misiones, Argentina.',
    sContact: 'Contact',
    lb: { close: 'Close', prev: 'Previous', next: 'Next' },
  },
};

export default function PressPage({ lang = 'es' }: { lang?: Lang }) {
  const t = T[lang];
  const role = (r: string) => (lang === 'es' ? r : ROLE_EN[r] ?? r);
  const name = (n: string) => (lang === 'es' ? n : NAME_EN[n] ?? n);
  const thanks = lang === 'es' ? THANKS : thanksEn(THANKS);

  return (
    <div className="inner" lang={lang}>
      <Nav active="prensa" lang={lang} esHref="/prensa" enHref="/en/press" />

      <header className="d-cover">
        <Poster src={POSTER_V} caption={t.poster} download={t.download} />
        <div className="d-intro">
          <h1>Mi yo es un yopará</h1>
          <p>{t.intro}</p>
          <div className="d-meta">
            {t.meta.map(([k, v]) => (
              <div key={k}><b>{k}</b><span>{v}</span></div>
            ))}
          </div>
          <Support className="d-support" label={t.support} />
        </div>
      </header>

      <main className="d-wrap">
        <Section label={t.sTeaser}>
          <Teaser title={t.teaser} lang={lang} />
        </Section>

        <Section label={t.sSyn}>
          <h2>{t.synH}</h2>
          <p className="d-lead">{t.synLead}</p>
          <p>{t.synP}</p>
        </Section>

        <Section label={t.sFicha}>
          <div className="p-ficha">
            {t.ficha.map(([k, v]) => (
              <div key={k}><b>{k}</b><span>{v}</span></div>
            ))}
          </div>
        </Section>

        <Section label={t.sWork}>
          <h2>{t.workH}</h2>
          {t.work.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <blockquote className="d-quote">
            {t.quote}
            <cite>Cristino Bogado</cite>
          </blockquote>
        </Section>

        <Section label={t.sImg}>
          <h2>{t.postersH}</h2>
          <p>{t.postersP}</p>
          <figure style={{ margin: '0 0 12px' }}>
            <a href={POSTER_H} data-lb data-cap={t.posterH} style={{ display: 'block', cursor: 'zoom-in' }}>
              <img src={POSTER_H} width={1200} height={800} alt={`Mi yo es un yopará — ${t.posterH}`} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </a>
            <figcaption className="fig-cap">
              <span>{t.posterH} · 1200 × 800 px</span>
              <a href={POSTER_H} download>{t.downloadJpg}</a>
            </figcaption>
          </figure>
          <p style={{ fontSize: 14, color: 'var(--humo)', marginBottom: 56 }}>
            {t.posterV} <a href={POSTER_V} download>{t.downloadJpgLower}</a>
          </p>

          <h2>{t.stillsH}</h2>
          <p>{t.stillsP}</p>
          <p className="zip">
            <a className="btn btn-light" href="/descargas/mi-yo-es-un-yopara-imagenes-prensa.zip" download>
              <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v7M2.5 5 6 8.5 9.5 5M1.5 11h9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {t.zip}
            </a>
            <span>{t.zipMeta}</span>
          </p>
          <Slider
            inset
            labels={t.reel}
            slides={PRESS_GALLERY.map((key) => ({ src: STILLS[key].src, cap: lang === 'es' ? STILLS[key].es : STILLS[key].en, dl: t.downloadJpg }))}
          />
        </Section>

        <Section label={t.sMusic}>
          <div className="d-audio">
            <div className="t"><span>{t.track}</span><span>3:10</span></div>
            <p className="n">{t.trackBy}</p>
            <p>{t.trackP}</p>
            <audio controls preload="metadata" src={AUDIO_ALTAR} />
          </div>
        </Section>

        <Section label={t.sDir}>
          <h2>Josi Guaimas</h2>
          {t.bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Section>

        <Section label={t.sCred}>
          <p className="d-lead" style={{ marginBottom: 28 }}>{t.dedic}</p>
          <div className="p-cred">
            {CREDITS.map(([r, n]) => (
              <div key={r + n}><b>{role(r)}</b><span>{name(n)}</span></div>
            ))}
          </div>
          <h3>{t.thanksH}</h3>
          <p>{thanks}</p>
          <h3>{t.supportH}</h3>
          <p>{t.supportList}</p>
          <p style={{ marginTop: 36, color: 'var(--humo)' }}>{t.made}</p>
        </Section>

        <Section label={t.sContact}>
          <p className="d-lead">
            Josi Guaimas<br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </Section>
      </main>

      <Footer lang={lang} />
      <Lightbox labels={t.lb} />
    </div>
  );
}
