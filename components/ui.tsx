import Link from 'next/link';
import type { ReactNode } from 'react';
import { EMAIL, TEASER_ID } from '@/lib/data';

export function TopBar({ left, lang = 'es' }: { left: string; lang?: 'es' | 'en' }) {
  return (
    <nav className="d-top">
      <span>{left}</span>
      <span className="d-nav">
        <Link href="/">{lang === 'es' ? 'Inicio' : 'Home'}</Link>
        <Link href="/prensa">{lang === 'es' ? 'Prensa' : 'Press'}</Link>
        <Link href="/sponsors">Sponsors</Link>
        <Link href="/en/sponsors">EN</Link>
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
