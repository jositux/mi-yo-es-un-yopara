import { preload } from 'react-dom';
import Particles from '@/components/effects/Particles';
import Logo from '@/components/ui/Logo';
import { PlayIcon } from '@/components/ui/icons';
import { HOME } from '@/lib/content/home';
import type { Lang } from '@/lib/i18n';
import { TEASER_POSTER } from '@/lib/site';

const POSTER = '/img/hero-poster.jpg';

/** 1. Apertura: video de fondo, logo como título, crédito y miniatura del teaser. */
export default function Hero({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  // Es lo primero que se ve: se pide antes que el video
  preload(POSTER, { as: 'image', fetchPriority: 'high' });
  return (
    <header className="open">
      <video className="h-video" autoPlay muted loop playsInline preload="auto" poster={POSTER}>
        <source src="/video/hero-loop-mobile.mp4" type="video/mp4" media="(max-width: 700px) and (orientation: portrait)" />
        <source src="/video/hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="hero-glow" aria-hidden="true" />
      <Particles className="dust dust-hero" glow={1.25} />
      <div className="open-in">
        <h1>
          <Logo alt="Mi yo es un yopará" />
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
              <PlayIcon /> {t.teaser}
            </span>
          </a>
        </span>
      </div>
      <a href="#teaser" className="cue" aria-label={t.down} />
    </header>
  );
}
