import Link from 'next/link';
import type { ReactNode } from 'react';
import { EMAIL, TEASER_MP4, TEASER_POSTER } from '@/lib/data';

export const LOGO = '/img/logo-mi-yo-es-un-yopara.png';
export const LOGO_IAAVIM = '/img/logo-iaavim-blanco.png';

type Lang = 'es' | 'en';

export function LangSwitch({ lang, esHref, enHref }: { lang: Lang; esHref: string; enHref: string }) {
  return (
    <div className="lang" role="group" aria-label={lang === 'es' ? 'Idioma' : 'Language'}>
      <Link href={enHref} className={lang === 'en' ? 'on' : undefined} hrefLang="en" aria-current={lang === 'en' ? 'true' : undefined}>EN</Link>
      <Link href={esHref} className={lang === 'es' ? 'on' : undefined} hrefLang="es" aria-current={lang === 'es' ? 'true' : undefined}>ES</Link>
    </div>
  );
}

/** Menú común a todas las páginas. EN | ES siempre a la derecha. */
export function Nav({
  active,
  lang = 'es',
  esHref = '/',
  enHref = '/en',
  home = false,
}: {
  active?: 'home' | 'prensa' | 'sponsors';
  lang?: Lang;
  esHref?: string;
  enHref?: string;
  home?: boolean;
}) {
  const links: ['home' | 'prensa' | 'sponsors', string, string][] = [
    ['prensa', lang === 'es' ? 'Prensa' : 'Press', lang === 'es' ? '/prensa' : '/en/press'],
    ['sponsors', 'Sponsors', lang === 'es' ? '/sponsors' : '/en/sponsors'],
  ];
  return (
    <nav className={home ? 'nav nav-home' : 'nav'}>
      <Link href={lang === 'en' ? '/en' : '/'} className="nav-logo" aria-label="Mi yo es un yopará · Home" aria-current={active === 'home' ? 'page' : undefined}>
        <img src={LOGO} alt="" width={1400} height={1049} />
      </Link>
      <div className="nav-links">
        {links.map(([key, label, href]) => (
          <Link key={key} href={href} className={active === key ? 'on' : undefined} aria-current={active === key ? 'page' : undefined}>
            {label}
          </Link>
        ))}
      </div>
      <LangSwitch lang={lang} esHref={esHref} enHref={enHref} />
    </nav>
  );
}

/** @deprecated se mantiene por compatibilidad: usa Nav */
export function TopBar({ lang = 'es', esHref, enHref }: { left?: string; lang?: Lang; esHref?: string; enHref?: string }) {
  return <Nav active={esHref === '/prensa' ? 'prensa' : 'sponsors'} lang={lang} esHref={esHref} enHref={enHref} />;
}

/** Bloque de página interna: nombre de la sección a la izquierda, contenido a la derecha. */
export function Section({ label, children }: { n?: string; label: string; children: ReactNode }) {
  return (
    <section className="blk">
      <h2 className="blk-label">{label}</h2>
      <div className="blk-body">{children}</div>
    </section>
  );
}

export function Support({ label = 'Con el apoyo de', className = 'support' }: { label?: string; className?: string }) {
  return (
    <div className={className}>
      <span>{label}</span>
      <img src={LOGO_IAAVIM} alt="Gobierno de Misiones · Instituto de Artes Audiovisuales de Misiones (IAAviM)" width={1200} height={201} />
    </div>
  );
}

export function Poster({ src, caption, download }: { src: string; caption: string; download?: string }) {
  return (
    <figure className="poster">
      <a href={src} data-lb data-cap={caption}>
        <img src={src} width={800} height={1200} alt={`Mi yo es un yopará — ${caption}`} />
      </a>
      <figcaption>
        <span>{caption}</span>
        {download && <a href={src} download>{download}</a>}
      </figcaption>
    </figure>
  );
}

export function Teaser({ title }: { title: string }) {
  return (
    <div className="vid">
      <div className="embed">
        <video
          src={TEASER_MP4}
          poster={TEASER_POSTER}
          title="Mi yo es un yopará — Teaser"
          controls
          playsInline
          preload="none"
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture
        />
      </div>
      <p className="vid-title">{title}</p>
    </div>
  );
}

export function Footer({ lang = 'es' }: { right?: string; lang?: Lang }) {
  return (
    <footer className="sfoot">
      <Link href="/" className="sfoot-logo" aria-label="Mi yo es un yopará">
        <img src={LOGO} alt="" width={1400} height={1049} />
      </Link>
      <Support label={lang === 'es' ? 'Con el apoyo de' : 'Supported by'} className="sfoot-support" />
      <p className="sfoot-meta">
        <Link href={lang === 'es' ? '/preguntas' : '/en/faq'}>{lang === 'es' ? 'Preguntas frecuentes' : 'FAQ'}</Link>
        {lang === 'es' ? 'Hecho en Oberá, Misiones, Argentina' : 'Made in Oberá, Misiones, Argentina'}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </footer>
  );
}
