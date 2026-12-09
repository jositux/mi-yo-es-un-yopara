import Lightbox from '@/components/Lightbox';
import { Footer, Poster, Section, Teaser, TopBar } from '@/components/ui';
import {
  AUDIO_ALTAR, CREDITS, EMAIL, POSTER_H, POSTER_V, PRESS_GALLERY, STILLS, SUPPORT_ES, THANKS,
} from '@/lib/data';

export default function PressPage() {
  return (
    <div>
      <TopBar left="Prensa · Mi yo es un yopará · 2026" esHref="/prensa" />

      <header className="d-cover">
        <Poster src={POSTER_V} caption="Afiche oficial" download="Descargar afiche" />
        <div className="d-intro">
          <p className="k">Cortometraje experimental · 2026</p>
          <h1>Mi yo es un <em>yopará</em></h1>
          <p>
            Un poema audiovisual sobre la identidad mestiza de la Triple Frontera, en animación 3D e imagen real,
            basado en el poema de Cristino Bogado.
          </p>
          <div className="d-meta">
            <div><b>Dirección</b><span>Josi Guaimas</span></div>
            <div><b>Poema</b><span>Cristino Bogado</span></div>
            <div><b>Duración</b><span>14:44 min</span></div>
            <div><b>País</b><span>Argentina</span></div>
          </div>
          <p className="d-support">
            Con el apoyo del Instituto de Artes Audiovisuales de Misiones (IAAviM) · Gobierno de Misiones
          </p>
        </div>
      </header>

      <main className="d-wrap">
        <Section n="01" label="Teaser">
          <Teaser title="Teaser oficial · 30 s" />
        </Section>

        <Section n="02" label="Sinopsis">
          <h2>Un yo hecho de lenguas mezcladas</h2>
          <p className="d-lead">
            El yopará, la mezcla cotidiana de guaraní y español, es la metáfora de un yo mestizo y fragmentado,
            atravesado por las lenguas, los objetos y las memorias de la Triple Frontera. <em>Mi yo es un yopará</em>{' '}
            es un cortometraje experimental que cruza animación 3D e imagen real para convertir ese poema en paisaje.
          </p>
          <p>
            Una cámara sobrevuela una Triple Frontera en miniatura. Surge una piel que se vuelve territorio, recorrida
            por figuras de madera apyká. Las banderas abren paso a un espacio donde los objetos cotidianos de frontera
            mutan en una criatura en metamorfosis. El viaje termina en imagen real: un altar de <em>kurusu jeguá</em>{' '}
            cubierto de chipas, collares de porotos y luces LED, donde una niña se balancea sobre un caballito de
            madera metafórico.
          </p>
        </Section>

        <Section n="03" label="Ficha técnica">
          <div className="p-ficha">
            <div><b>Título</b><span>Mi yo es un yopará</span></div>
            <div><b>Año</b><span>2026</span></div>
            <div><b>Duración</b><span>14:44 min</span></div>
            <div><b>País</b><span>Argentina (Oberá, Misiones)</span></div>
            <div><b>Género</b><span>Experimental</span></div>
            <div><b>Técnica</b><span>Animación 3D (Blender) e imagen real</span></div>
            <div><b>Idiomas</b><span>Guaraní, español, portugués y otros idiomas</span></div>
            <div><b>Basado en</b><span>“Mi yo es un yopará”, de Cristino Bogado</span></div>
            <div><b>Apoyo</b><span>Instituto de Artes Audiovisuales de Misiones (IAAviM) · Gobierno de Misiones</span></div>
          </div>
        </Section>

        <Section n="04" label="La obra">
          <h2>La Triple Frontera como cuerpo</h2>
          <p>
            El corto parte del poema del escritor paraguayo Cristino Bogado, donde el yopará funciona como metáfora de
            una identidad atravesada por varias lenguas y culturas. Sobre una piel que se vuelve paisaje avanzan los
            apyká, esculturas de madera catalogadas en el Museo del Barro de Asunción, que en la película dan origen
            al lenguaje.
          </p>
          <p>
            Los objetos del mercado de frontera —bolsos, almidón de mandioca, maíz, porotos, chipas— se mezclan y
            mutan hasta convertirse en criaturas: el yopará hecho materia. El cierre, filmado en imagen real, sitúa
            ese yo digital en un rito vivo de la región, el altar de kurusu jeguá.
          </p>
          <blockquote className="d-quote">
            “Mi Yo es un jopará de española balbuceante y guaraní guarango”
            <cite>Cristino Bogado</cite>
          </blockquote>
        </Section>

        <Section n="05" label="Afiches e imágenes">
          <h2>Afiches</h2>
          <p>Afiche oficial en sus dos versiones, en JPG.</p>
          <figure style={{ margin: '0 0 12px' }}>
            <a href={POSTER_H} data-lb data-cap="Afiche horizontal" style={{ display: 'block', cursor: 'zoom-in' }}>
              <img src={POSTER_H} width={1200} height={800} alt="Mi yo es un yopará — afiche horizontal" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </a>
            <figcaption className="fig-cap">
              <span>Afiche horizontal · 1200 × 800 px</span>
              <a href={POSTER_H} download>Descargar JPG</a>
            </figcaption>
          </figure>
          <p style={{ fontSize: 14, color: 'var(--mute)', marginBottom: 56 }}>
            Afiche vertical (800 × 1200 px): <a href={POSTER_V} download>descargar JPG</a>
          </p>

          <h2>Imágenes para prensa</h2>
          <p>
            Fotogramas del cortometraje en JPG, libres para uso periodístico citando <em>Mi yo es un yopará</em>, de
            Josi Guaimas.
          </p>
          <div className="p-gal">
            {PRESS_GALLERY.map((key, i) => {
              const s = STILLS[key];
              const n = String(i + 1).padStart(2, '0');
              return (
                <figure key={key} className={s.wide ? 'w' : undefined}>
                  <a href={s.src} data-lb data-cap={s.es}>
                    <img loading="lazy" src={s.src} alt={`Mi yo es un yopará — ${s.es}`} />
                  </a>
                  <figcaption className="fig-cap">
                    <span>{n} · {s.es}</span>
                    <a href={s.src} download>Descargar JPG</a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Section>

        <Section n="06" label="Música">
          <div className="d-audio">
            <div className="t"><span>Música del final</span><span>3:10</span></div>
            <p className="n">Leandro Yannhi · Música altar</p>
            <p>Arpa paraguaya, cuerdas y coros sobre una polka deconstruida.</p>
            <audio controls preload="metadata" src={AUDIO_ALTAR} />
          </div>
        </Section>

        <Section n="07" label="Director">
          <h2>Josi Guaimas</h2>
          <p>
            Artista e ingeniero de software, creció en la Triple Frontera, un territorio de cruces de lenguas, músicas
            y memorias que atraviesa su obra. Trabaja entre el arte y la tecnología: instalaciones interactivas,
            cortometrajes animados y experiencias inmersivas donde se cruzan el sonido, la visualidad 3D y la escritura
            poética. Su investigación explora las estéticas fronterizas, el cyberpunk latinoamericano y la
            decolonialidad en el arte contemporáneo.
          </p>
          <p>
            Forma parte de Filmar Música y de Poéticas Ensayísticas Decoloniales (PED), es cofundador de Interfaz.co y
            creó Kube y su Conjunto. Junto a sus equipos recibió los premios India Catalina, Interactive Media Awards,
            Horizon Interactive Awards, Plataforma Futuro, el Sello Buen Diseño Argentino y RTVCPlay. Sus proyectos se
            mostraron en La Marca Original (CCK), el Creative Commons Global Summit y el festival Narrar el Futuro.
          </p>
        </Section>

        <Section n="08" label="Créditos">
          <p className="d-lead" style={{ marginBottom: 28 }}>Dedicado a mamá y papá.</p>
          <div className="p-cred">
            {CREDITS.map(([role, names]) => (
              <div key={role + names}><b>{role}</b><span>{names}</span></div>
            ))}
          </div>
          <h3>Agradecimientos especiales</h3>
          <p>{THANKS}</p>
          <h3>Con el apoyo de</h3>
          <p>{SUPPORT_ES}</p>
          <p style={{ marginTop: 36, color: 'var(--mute)' }}>
            Inspirado en nuestra querida Triple Frontera. Hecho en Oberá, Misiones, Argentina.
          </p>
        </Section>

        <Section n="09" label="Contacto">
          <p className="d-lead">
            Josi Guaimas<br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </Section>
      </main>

      <Footer right="Mi yo es un yopará · Josi Guaimas · 2026 · Hecho en Oberá, Misiones" />
      <Lightbox labels={{ close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' }} />
    </div>
  );
}
