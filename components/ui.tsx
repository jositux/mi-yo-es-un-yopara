import Link from 'next/link';
import type { ReactNode } from 'react';
import { EMAIL, TEASER_ID } from '@/lib/data';

export function LangSwitch({ lang, esHref, enHref }: { lang: 'es' | 'en'; esHref: string; enHref: string }) {
  return (
    <span className="lang">
      <Link href={enHref} className={lang === 'en' ? 'on' : undefined}>EN</Link>
      <i>|</i>
      <Link href={esHref} className={lang === 'es' ? 'on' : undefined}>ES</Link>
    </span>
  );
}

export function TopBar({ left, lang = 'es', esHref = '/', enHref = '/en/sponsors' }: { left: string; lang?: 'es' | 'en'; esHref?: string; enHref?: string }) {
  return (
    <nav className="d-top">
      <Link href="/" className="d-home">{left}</Link>
      <span className="d-nav">
        <Link href="/">Home</Link>
        <Link href="/prensa">{lang === 'es' ? 'Prensa' : 'Press'}</Link>
        <Link href={lang === 'es' ? '/sponsors' : '/en/sponsors'}>Sponsors</Link>
        <LangSwitch lang={lang} esHref={esHref} enHref={enHref} />
      </span>
    </nav>
  );
}

export function Section({ n, label, children }: { n: string; label: string; children: ReactNode }) {
  return (
    <section className="d-sec">
      <div className="d-side">
        <span className="d-num">{n}</span>
        <span className="d-label">{label}</span>
      </div>
      <div className="d-main">{children}</div>
    </section>
  );
}

export function Poster({ src, caption, download }: { src: string; caption: string; download?: string }) {
  return (
    <figure className="poster">
      <a href={src} data-lb data-cap={caption}>
        <img src={src} width={800} height={1200} alt={`Mi yo es un yopará — ${caption}`} />
      </a>
      {download && (
        <figcaption>
          <span>{caption} · 800 × 1200 px</span>
          <a href={src} download>{download}</a>
        </figcaption>
      )}
    </figure>
  );
}

export function Teaser({ title }: { title: string }) {
  return (
    <div className="d-vid">
      <div className="d-embed">
        <iframe
          src={`https://www.youtube.com/embed/${TEASER_ID}`}
          title="Mi yo es un yopará — Teaser"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="d-vmeta">
        <p className="d-vt">{title}</p>
      </div>
    </div>
  );
}

export function Footer({ right }: { right: string }) {
  return (
    <footer className="d-foot">
      <span>{right}</span>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </footer>
  );
}
