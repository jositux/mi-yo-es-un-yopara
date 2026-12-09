import Link from 'next/link';
import Lightbox from '@/components/Lightbox';
import Slider, { type Slide } from '@/components/Slider';
import TeaserButton, { PlayIcon } from '@/components/TeaserButton';
import { RevealOnScroll, ScrubText } from '@/components/ScrollFx';
import { LOGO, Nav, Support } from '@/components/ui';
import { CREDITS, STILLS } from '@/lib/data';

const N = (file: string, cap: string): Slide => ({ src: `/img/stills/${file}.jpg`, cap });
const O = (k: keyof typeof STILLS): Slide => ({ src: STILLS[k].src, cap: STILLS[k].es });
const SLIDES: Slide[] = [
  N('retrato-en-el-altar', 'Retrato en el Kurusú Jegua'),
  N('animales-sobre-la-piel', 'Apyká recorren la piel'),
  O('manada'),
  N('cruz-de-neon', 'Cruz de neón en el Kurusú Jegua'),
  N('bandera-micelio', 'Bandera micelio'),
  N('chipa', 'Chipa'),
  O('coati'),
  N('la-muneca', 'Linda La Blair'),
  N('criatura-sobre-la-piel', 'Yaguareté Apyká'),
  N('rosarios-de-chipa', 'Rosario de porotos y caramelos'),
  O('tatu'),
  N('mascara-en-el-desierto', 'Máscara leporino'),
  N('bolsos-con-mandioca', 'Bolsos del mercado con mandioca'),
  O('yaguarete'),
  N('nina-en-el-altar', 'La niña en el Kurusú Jegua'),
  N('almidon', 'Almidón de mandioca'),
  O('tortugas'),
  N('yuyos-en-el-altar', 'Yuyos en el Kurusú Jegua'),
  N('filamentos-de-luz', 'Luz de lenguajes'),
  O('pecari'),
  O('mandarina'),
  O('maiz'),
  O('bolsos'),
  O('patita'),
  O('manito'),
];

// Créditos: los tres principales arriba, el resto del equipo y la música debajo.
const LEAD_ROLES = ['Guion y dirección', 'Poema y voz en off', 'Producción general'];
const LEAD = LEAD_ROLES.map((r) => CREDITS.find(([role]) => role === r)!).filter(Boolean);
const MUSIC = CREDITS.filter(([role]) => role.startsWith('Música'));
const TEAM = CREDITS.filter(([role]) => !LEAD_ROLES.includes(role) && !role.startsWith('Música'));

const FICHA: [string, string][] = [
  ['Duración', '14:44 min'],
  ['Técnica', 'Animación 3D e imagen real'],
  ['Idiomas', 'Guaraní, español, portugués y otros idiomas'],
  ['Origen', 'Oberá, Misiones, Argentina'],
  ['Estreno', 'Mayo 2027'],
  ['Circuito', 'Festivales internacionales 2027–2028'],
];

export default function HomePage() {
  return (
    <div className="home">
      <Nav active="home" home />

      {/* APERTURA: formato cine */}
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
            Un ensayo audiovisual de Josi Guaimas
            <span>Basado en el poema homónimo de Cristino Bogado</span>
          </p>
          <div className="actions">
            <TeaserButton className="btn btn-light">
              <PlayIcon /> Ver teaser
            </TeaserButton>
            <Link href="/prensa" className="btn">Press kit</Link>
          </div>
        </div>
      </header>

      {/* POEMA */}
      <section className="poem" data-reveal>
        <div className="frame frame-iris">
          <img className="frame-media" src="/img/stills/nina-en-el-altar.jpg" alt="La niña en el Kurusú Jegua" loading="lazy" />
        </div>
        <blockquote className="poem-lines">
          <p className="line" data-reveal style={{ ['--d' as string]: '500ms' }}>Mi Yo es un Yopará de española balbuceante y guaraní guarango.</p>
          <p className="line line-b" data-reveal style={{ ['--d' as string]: '1500ms' }}>Es una comida verbal, una oración gastronómica.</p>
          <cite data-reveal style={{ ['--d' as string]: '2300ms' }}>Cristino Bogado</cite>
        </blockquote>
      </section>

      {/* STORYLINE */}
      <section className="story">
        <aside data-reveal>
          <b>14:44 min</b>
          Oberá, Misiones
          <br />
          Triple Frontera
        </aside>
        <ScrubText>
          {'Donde las lenguas se mezclan una piel se vuelve territorio y pequeñas criaturas de madera despiertan sobre ella.'}
        </ScrubText>
        <p data-reveal style={{ ['--d' as string]: '200ms' }}>
          Un viaje sensorial por una identidad hecha de mezclas. Animación e imagen real, guaraní, español y portugués:
          el yopará convertido en paisaje.
        </p>
      </section>

      {/* FOTOGRAMAS */}
      <section className="reel" aria-label="Fotogramas" data-reveal>
        <Slider slides={SLIDES} labels={{ prev: 'Anterior', next: 'Siguiente', of: 'de', unit: 'fotogramas' }} />
      </section>

      {/* DIVISOR */}
      <figure className="divider" data-reveal>
        <img src="/img/stills/criatura-sobre-la-piel.jpg" alt="Yaguareté Apyká sobre la piel" loading="lazy" />
      </figure>

      {/* TEASER */}
      <section className="teaser" data-reveal>
        <div className="teaser-head">
          <h2>Teaser</h2>
          <span>30 s</span>
        </div>
        <TeaserButton className="screen" ariaLabel="Ver teaser">
          <img src="/img/stills/dunas-al-anochecer.jpg" alt="" loading="lazy" />
          <i><PlayIcon size={22} /></i>
        </TeaserButton>
      </section>

      {/* CRÉDITOS FINALES */}
      <section className="credits" aria-label="Créditos">
        <img data-reveal className="credits-logo" src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} loading="lazy" />

        <dl className="lead-cr">
          {LEAD.map(([role, name], i) => (
            <div key={role} data-reveal style={{ ['--d' as string]: `${i * 180}ms` }}><dt>{role}</dt><dd>{name}</dd></div>
          ))}
        </dl>

        <dl className="team">
          {TEAM.map(([role, name], i) => (
            <div key={role} data-reveal style={{ ['--d' as string]: `${(i % 4) * 90}ms` }}><dt>{role}</dt><dd>{name}</dd></div>
          ))}
        </dl>

        <dl className="team music">
          {MUSIC.map(([role, name], i) => (
            <div key={role} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}><dt>{role}</dt><dd>{name}</dd></div>
          ))}
        </dl>

        <p className="dedic" data-reveal>Dedicado a mamá y papá.</p>

        <dl className="ficha" data-reveal>
          {FICHA.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <div data-reveal>
          <Support />
        </div>
        <p className="made">Hecho en Oberá, Misiones, Argentina.</p>

        <div className="cta">
          <Link href="/prensa" className="btn">Press kit completo</Link>
          <Link href="/sponsors" className="btn">Ser sponsor</Link>
        </div>
      </section>

      <RevealOnScroll />
      <Lightbox labels={{ close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' }} />
    </div>
  );
}
