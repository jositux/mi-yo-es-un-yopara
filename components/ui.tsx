import Link from 'next/link';
import type { ReactNode } from 'react';
import InlineTeaser from '@/components/InlineTeaser';
import { EMAIL } from '@/lib/data';

export const LOGO = '/img/logo-mi-yo-es-un-yopara.png';
export const LOGO_IAAVIM = '/img/logo-iaavim-blanco.png';

type Lang = 'es' | 'en';

const DL_ICON = (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M6 1v7M2.5 5 6 8.5 9.5 5M1.5 11h9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const DownloadIcon = () => DL_ICON;

export function LangSwitch({ lang, esHref, enHref }: { lang: Lang; esHref: string; enHref: string }) {
  return (
    <div className="lang" role="group" aria-label={lang === 'es' ? 'Idioma' : 'Language'}>
      <Link href={enHref} className={lang === 'en' ? 'on' : undefined} hrefLang="en" aria-current={lang === 'en' ? 'true' : undefined}>EN</Link>
      <Link href={esHref} className={lang === 'es' ? 'on' : undefined} hrefLang="es" aria-current={lang === 'es' ? 'true' : undefined}>ES</Link>
    </div>
  );
}

/**
 * Menú flotante en tres zonas: logo a la izquierda, píldoras al centro y EN | ES a la derecha.
 * En la home suma la píldora "Press kit" como llamada a la acción.
 * El logo es blanco sobre video y fondos oscuros y se tiñe (on-light) sobre el papel.
 */
export function Nav({
  active,
  lang = 'es',
  esHref = '/',
  enHref = '/en',
  home = false,
  pressKit,
}: {
  active?: 'home' | 'prensa' | 'sponsors';
  lang?: Lang;
  esHref?: string;
  enHref?: string;
  home?: boolean;
  pressKit?: string;
}) {
  const press = lang === 'es' ? '/prensa' : '/en/press';
  const links: ['prensa' | 'sponsors', string, string][] = [
    ['prensa', lang === 'es' ? 'Prensa' : 'Press', press],
    ['sponsors', 'Sponsors', lang === 'es' ? '/sponsors' : '/en/sponsors'],
  ];
  return (
    <nav className={home ? 'nav nav-home' : 'nav on-light'}>
      <Link href={lang === 'en' ? '/en' : '/'} className="nav-logo" aria-label="Mi yo es un yopará · Home" aria-current={active === 'home' ? 'page' : undefined}>
        <img src={LOGO} alt="" width={1400} height={1049} />
      </Link>
      <div className="pills">
        {links.map(([key, label, href]) => (
          <Link key={key} href={href} className={active === key ? 'pill on' : 'pill'} aria-current={active === key ? 'page' : undefined}>
            {label}
          </Link>
        ))}
        {home && pressKit && (
          <Link href={press} className="pill pill-cta">{pressKit}</Link>
        )}
      </div>
      <LangSwitch lang={lang} esHref={esHref} enHref={enHref} />
    </nav>
  );
}

/** Bloque de página interna: etiqueta fija a la izquierda, contenido a la derecha. */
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
      <a className="support-link" href="https://www.iaavim.gob.ar/" target="_blank" rel="noopener" data-sponsor="IAAviM">
        <img src={LOGO_IAAVIM} alt="Gobierno de Misiones · Instituto de Artes Audiovisuales de Misiones (IAAviM)" width={1200} height={201} />
      </a>
    </div>
  );
}

/** Afiche vertical de la portada interna: se descubre de abajo hacia arriba al cargar. */
export function Poster({ src, caption, download }: { src: string; caption: string; download?: string }) {
  return (
    <figure className="poster unveil">
      <a href={src} data-lb data-cap={caption}>
        <img src={src} width={800} height={1200} alt={`Mi yo es un yopará — ${caption}`} />
      </a>
      <figcaption>
        <span>{caption}</span>
        {download && (
          <a className="dl" href={src} download>
            {DL_ICON}
            {download}
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export function Teaser({ title, lang = 'es' }: { title: string; lang?: Lang }) {
  return (
    <div className="vid rv">
      <InlineTeaser label={lang === 'es' ? 'Ver teaser' : 'Watch teaser'} />
      <p className="vid-title">{title}</p>
    </div>
  );
}

/** Pie oscuro: queda fijo debajo y el papel de la página se desliza descubriéndolo. */
export function Footer({ lang = 'es' }: { right?: string; lang?: Lang }) {
  return (
    <footer className="sfoot dark">
      <Link href={lang === 'en' ? '/en' : '/'} className="sfoot-logo" aria-label="Mi yo es un yopará">
        <img src={LOGO} alt="" width={1400} height={1049} loading="lazy" />
      </Link>
      <Support label={lang === 'es' ? 'Con el apoyo de' : 'Supported by'} />
      <p className="sfoot-meta">
        <Link href={lang === 'es' ? '/#preguntas' : '/en#preguntas'}>{lang === 'es' ? 'Preguntas frecuentes' : 'FAQ'}</Link>
        <span>{lang === 'es' ? 'Hecho en Oberá, Misiones, Argentina' : 'Made in Oberá, Misiones, Argentina'}</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </footer>
  );
}
