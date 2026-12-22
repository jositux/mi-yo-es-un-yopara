import InnerPage from '@/components/layout/InnerPage';
import { DownloadIcon } from '@/components/ui/icons';
import Poster from '@/components/ui/Poster';
import Rows from '@/components/ui/Rows';
import Section from '@/components/ui/Section';
import Slider from '@/components/ui/Slider';
import Teaser from '@/components/ui/Teaser';
import { Mask, Scrub } from '@/components/ui/Words';
import { credit, CREDITS, role, thanksList } from '@/lib/content/credits';
import { PRESS } from '@/lib/content/press';
import { reelSlides } from '@/lib/content/stills';
import { UI } from '@/lib/content/ui';
import type { Lang } from '@/lib/i18n';
import { AUDIO_ALTAR, EMAIL, POSTER_H, POSTER_V } from '@/lib/site';

/** Press kit: teaser, sinopsis, ficha, imágenes para descargar, música, director, créditos y contacto. */
export default function PressPage({ lang }: { lang: Lang }) {
  const t = PRESS[lang];
  const thanks = thanksList(lang);
  return (
    <InnerPage
      page="press"
      lang={lang}
      title={<>Mi yo es un <span className="t2">yopará</span></>}
      intro={t.intro}
      meta={t.meta}
      poster={<Poster src={POSTER_V} caption={t.poster} download={t.download} />}
    >
      <Section label={t.sTeaser}>
        <Teaser title={t.teaser} lang={lang} />
      </Section>

      <Section label={t.sSyn}>
        <div className="txt">
          <Mask>{t.synH}</Mask>
          <Scrub className="lead">{t.synLead}</Scrub>
          <p className="rv">{t.synP}</p>
        </div>
      </Section>

      <Section label={t.sFicha}>
        <Rows rows={t.ficha as [string, string][]} />
      </Section>

      <Section label={t.sWork}>
        <div className="txt">
          <Mask>{t.workH}</Mask>
          {t.work.map((p) => (
            <p key={p.slice(0, 24)} className="rv">{p}</p>
          ))}
          <blockquote className="quote">
            <Scrub>{t.quote}</Scrub>
            <cite className="rv">Cristino Bogado</cite>
          </blockquote>
        </div>
      </Section>

      <Section label={t.sImg}>
        <Mask>{t.postersH}</Mask>
        <p className="rv">{t.postersP}</p>
        <figure className="ph-h rv">
          <a className="frame" href={POSTER_H} data-lb data-cap={t.posterH}>
            <img src={POSTER_H} width={1200} height={800} alt={`Mi yo es un yopará — ${t.posterH}`} loading="lazy" />
          </a>
          <figcaption className="fig-cap">
            <span>{t.posterH} · 1200 × 800 px</span>
            <a className="dl" href={POSTER_H} download>
              <DownloadIcon />
              {t.downloadJpg}
            </a>
          </figcaption>
        </figure>
        <p className="note rv">
          {t.posterV}{' '}
          <a className="ln" href={POSTER_V} download>{t.downloadJpgLower}</a>
        </p>

        <Mask>{t.stillsH}</Mask>
        <p className="rv">{t.stillsP}</p>
        <p className="zip rv">
          <a className="btn btn-tierra" href="/descargas/mi-yo-es-un-yopara-imagenes-prensa.zip" download>
            <DownloadIcon />
            {t.zip}
          </a>
          <span>{t.zipMeta}</span>
        </p>
        <Slider inset labels={UI[lang].reel} slides={reelSlides(lang, t.downloadJpg)} />
      </Section>

      <Section label={t.sMusic}>
        <div className="music dark rv">
          <div className="t">
            <span>{t.track}</span>
            <span>3:10</span>
          </div>
          <p className="n">{t.trackBy}</p>
          <p>{t.trackP}</p>
          <audio controls preload="metadata" src={AUDIO_ALTAR} />
        </div>
      </Section>

      <Section label={t.sDir}>
        <Mask>Josi Guaimas</Mask>
        <div className="bio">
          {t.bio.map((p) => (
            <p key={p.slice(0, 24)} className="rv">{p}</p>
          ))}
        </div>
      </Section>

      <Section label={t.sCred}>
        <Mask as="p" className="dedic">{t.dedic}</Mask>
        <Rows rows={CREDITS.map(([r, n]) => [role(r, lang), credit(n, lang)])} />
        <h3 className="rv">{t.thanksH}</h3>
        <p className="thanks rv">
          {thanks.map(({ name, org }, i) => (
            <span key={name} className={org ? 'org' : undefined}>
              {name}
              {i < thanks.length - 1 && (
                <>
                  <span className="sep-d"> · </span>
                  {!org && <span className="sep-m">, </span>}
                </>
              )}
            </span>
          ))}
        </p>
        <h3 className="rv">{t.supportH}</h3>
        <p className="rv">{t.supportList}</p>
        <p className="note rv made">{t.made}</p>
      </Section>

      <Section label={t.sContact}>
        <p className="contact rv">
          Josi Guaimas
          <br />
          <a className="ln" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </Section>
    </InnerPage>
  );
}
