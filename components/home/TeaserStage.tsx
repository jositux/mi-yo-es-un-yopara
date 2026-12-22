import { EnlargeIcon, PlayIcon, SoundIcons } from '@/components/ui/icons';
import { HOME } from '@/lib/content/home';
import type { Lang } from '@/lib/i18n';
import { TEASER_MP4, TEASER_POSTER } from '@/lib/site';

/** 2. Teaser: nace en la apertura y crece con el scroll; en pantallas táctiles queda fijo en su sección (effects/teaser.ts). */
export default function TeaserStage({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  return (
    <section className="tz" id="teaser">
      <div className="tz-stick" />
      <div className="tz-frame">
        <video muted playsInline loop preload="metadata" poster={TEASER_POSTER} aria-label="Mi yo es un yopará — Teaser">
          <source src={TEASER_MP4} type="video/mp4" />
        </video>
        <div className="tz-label">
          <h2>Teaser</h2>
          <span>30 s</span>
        </div>
        <div className="tz-btns">
          <button type="button" className="tz-full" aria-label={`${t.enlarge} teaser`} data-track="teaser_agrandar">
            <EnlargeIcon />
            <span>{t.enlarge}</span>
          </button>
          <button type="button" className="tz-sound" aria-pressed="false" aria-label={t.sound}>
            <SoundIcons />
          </button>
        </div>
        <a className="tz-cta" href="#teaser" data-track="ver_teaser">
          <PlayIcon /> {t.teaser}
        </a>
      </div>
    </section>
  );
}
