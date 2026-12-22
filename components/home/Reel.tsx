import { ArrowDownIcon } from '@/components/ui/icons';
import { HOME } from '@/lib/content/home';
import { reelSlides, thumb } from '@/lib/content/stills';
import { UI } from '@/lib/content/ui';
import type { Lang } from '@/lib/i18n';

/** 5. Fotogramas: anclados y movidos por el scroll en compu; de lado con el dedo en pantallas táctiles (effects/reel.ts). */
export default function Reel({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  const r = UI[lang].reel;
  const slides = reelSlides(lang);
  return (
    <section className="reel-pin" aria-label={r.label}>
      <div className="reel-stick">
        <div className="sl-track" aria-label={r.unit}>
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
            <b>1–2</b> {r.of} {slides.length} {r.unit}
          </p>
          <a href="#divisor" className="reel-down" aria-label={t.down}>
            <ArrowDownIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
