import Link from 'next/link';
import InnerPage from '@/components/layout/InnerPage';
import { ArrowRightIcon } from '@/components/ui/icons';
import Poster from '@/components/ui/Poster';
import Section from '@/components/ui/Section';
import Slider from '@/components/ui/Slider';
import Teaser from '@/components/ui/Teaser';
import { Mask, Scrub } from '@/components/ui/Words';
import { SPONSORS } from '@/lib/content/sponsors';
import { reelSlides } from '@/lib/content/stills';
import { UI } from '@/lib/content/ui';
import { ROUTES, type Lang } from '@/lib/i18n';
import { EMAIL, PHONE, POSTER_V } from '@/lib/site';

/** Propuesta para sponsors: paquete, destino del aporte, recorrido, la obra y contacto. */
export default function SponsorsPage({ lang }: { lang: Lang }) {
  const t = SPONSORS[lang];
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}`;
  return (
    <InnerPage
      page="sponsors"
      lang={lang}
      title={<><span className="pre">{t.h1a}</span> Mi yo es un <span className="t2">yopará</span></>}
      intro={t.intro}
      meta={t.meta}
      poster={<Poster src={POSTER_V} caption={t.poster} />}
    >
      <Section label={t.s1}>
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

      <Section label={t.s2}>
        <div className="txt">
          <Mask>{t.h2}</Mask>
          <Scrub className="lead">{t.lead2}</Scrub>
          <p className="rv">{t.p2}</p>
        </div>
      </Section>

      <Section label={t.s3}>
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

      <Section label={t.s4}>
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
          labels={UI[lang].reel}
          slides={reelSlides(lang)}
        />
        <p className="note rv press-link">
          {t.press}{' '}
          <Link className="ln" href={ROUTES.press[lang]}>{`miyoesunyopara.com${ROUTES.press[lang]}`}</Link>
        </p>
      </Section>

      <Section label={t.s5}>
        <div className="txt">
          <Mask>Josi Guaimas</Mask>
          <p className="rv">{t.bio}</p>
        </div>
      </Section>

      <Section label={t.s6}>
        <Mask>{t.h6}</Mask>
        <p className="lead rv">{t.lead6}</p>
        <div className="rv">
          <a className="btn btn-tierra cta-big" href={mail}>
            {t.cta}
            <ArrowRightIcon />
          </a>
        </div>
        <p className="contact-line rv">
          Josi Guaimas · <a className="ln" href={mail}>{EMAIL}</a> · {PHONE}
        </p>
      </Section>
    </InnerPage>
  );
}
