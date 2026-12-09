import Link from 'next/link';
import Lightbox from '@/components/Lightbox';
import TeaserButton from '@/components/TeaserButton';
import { EMAIL, POSTER_V, STILLS } from '@/lib/data';

const LOGO = '/img/logo-mi-yo-es-un-yopara.png';
const STRIP = ['manada', 'patita', 'coati', 'tortugas', 'tatu', 'yaguarete', 'pecari', 'maiz', 'mandarina', 'almidon', 'manito', 'bolsos'] as const;
const MOSAIC = ['piel', 'manada', 'coati', 'patita', 'ordem', 'manito', 'playmobil', 'yuyos', 'tatu'] as const;

export default function HomePage() {
  return (
    <div className="home">
      {/* HERO */}
      <header className="h-hero">
        <video className="h-video" autoPlay muted loop playsInline preload="auto" poster="/img/hero-poster.jpg">
          <source src="/video/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="h-shade" />
        <nav className="h-nav">
          <span className="h-mark">Un cortometraje de Josi Guaimas</span>
          <span className="h-links">
            <Link href="/prensa">Prensa</Link>
            <Link href="/sponsors">Sponsors</Link>
            <Link href="/en/sponsors">EN</Link>
          </span>
        </nav>
        <div className="h-center">
          <h1 className="h-logo">
            <img src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} />
          </h1>
          <p className="h-sub">Basado en el poema de <b>Cristino Bogado</b></p>
          <div className="h-cta">
            <TeaserButton label="Ver teaser" className="btn btn-light" />
            <Link href="/prensa" className="btn btn-ghost">Press kit</Link>
          </div>
        </div>
        <div className="h-bottom">
          <span>Estreno · Mayo 2027 · IMAX Posadas</span>
          <span>Festivales 2027 – 2028</span>
        </div>
      </header>

      {/* POEMA */}
      <section className="h-poem">
        <p className="h-kicker">Mi yo es un jopará</p>
        <blockquote>
          “Mi Yo es un jopará de española balbuceante y guaraní guarango.
          <br />
          Una mancha colorida, un mix nutritivo.”
        </blockquote>
        <cite>Cristino Bogado</cite>
      </section>

      {/* STORYLINE + STRIP */}
      <section className="h-story">
        <div className="h-story-text">
          <p className="h-kicker">Storyline</p>
          <h2>
            En la Triple Frontera, donde las lenguas se mezclan en cada palabra, una piel se vuelve territorio y
            pequeñas criaturas de madera despiertan sobre ella.
          </h2>
          <p>
            Un viaje sensorial por una identidad hecha de mezclas. Animación 3D e imagen real, guaraní, español y
            portugués: el yopará convertido en paisaje.
          </p>
        </div>
        <div className="h-marquee" aria-hidden>
          <div className="h-track">
            {[...STRIP, ...STRIP].map((k, i) => (
              <img key={k + i} src={STILLS[k].src} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* TEASER */}
      <section className="h-teaser">
        <div className="h-wrap">
          <p className="h-kicker">Teaser oficial</p>
          <div className="h-embed">
            <iframe
              src="https://www.youtube.com/embed/CzjgdyKqQMA?rel=0"
              title="Mi yo es un yopará — Teaser"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* MOSAIC */}
      <section className="h-mosaic">
        <div className="h-wrap">
          <p className="h-kicker">Fotogramas</p>
          <div className="h-grid">
            {MOSAIC.map((k, i) => (
              <a key={k} href={STILLS[k].src} data-lb data-cap={STILLS[k].es} className={`g${i}`}>
                <img src={STILLS[k].src} alt={STILLS[k].es} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FICHA */}
      <section className="h-facts">
        <div className="h-wrap h-facts-grid">
          <a href={POSTER_V} data-lb data-cap="Afiche oficial" className="h-poster">
            <img src={POSTER_V} alt="Afiche de Mi yo es un yopará" width={800} height={1200} loading="lazy" />
          </a>
          <div>
            <p className="h-kicker">El cortometraje</p>
            <dl className="h-dl">
              <div><dt>Dirección</dt><dd>Josi Guaimas</dd></div>
              <div><dt>Poema y voz</dt><dd>Cristino Bogado</dd></div>
              <div><dt>Duración</dt><dd>14:44 min</dd></div>
              <div><dt>Técnica</dt><dd>Animación 3D e imagen real</dd></div>
              <div><dt>Idiomas</dt><dd>Guaraní, español y portugués</dd></div>
              <div><dt>Origen</dt><dd>Oberá, Misiones, Argentina</dd></div>
              <div><dt>Estreno</dt><dd>Mayo 2027 · IMAX Posadas</dd></div>
              <div><dt>Circuito</dt><dd>Festivales internacionales 2027 – 2028</dd></div>
            </dl>
            <div className="h-cta" style={{ justifyContent: 'flex-start', marginTop: 32 }}>
              <Link href="/prensa" className="btn btn-light">Press kit</Link>
              <Link href="/sponsors" className="btn btn-ghost">Ser sponsor</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="h-foot">
        <img src={LOGO} alt="" width={1400} height={1049} className="h-foot-logo" />
        <p>Con el apoyo del Instituto de Artes Audiovisuales de Misiones (IAAviM) · Gobierno de Misiones</p>
        <p>Inspirado en nuestra querida Triple Frontera · Hecho en Oberá, Misiones, Argentina</p>
        <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </footer>

      <Lightbox labels={{ close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' }} />
    </div>
  );
}
