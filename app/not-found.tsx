import type { Metadata } from 'next';
import Link from 'next/link';
import { LOGO } from '@/components/ui';
import './not-found.css';

export const metadata: Metadata = {
  title: 'Página no encontrada · Page not found',
  robots: { index: false, follow: true },
  alternates: null,
};

export default function NotFound() {
  return (
    <main className="nf paper">
      <header className="nf-top">
        <Link href="/" aria-label="Mi yo es un yopará">
          <img src={LOGO} alt="Mi yo es un yopará" width={1400} height={1049} />
        </Link>
      </header>

      <div className="nf-frame">
        <img src="/img/stills/filamentos-de-luz.jpg" alt="" width={1672} height={941} />
        <p className="nf-code" aria-hidden="true">404</p>
      </div>

      <div className="nf-subs">
        <h1 lang="es">Esta escena quedó fuera del montaje.</h1>
        <p lang="en">This scene didn’t make the final cut.</p>
      </div>

      <p className="nf-note">
        <span lang="es">La página que buscás no existe o cambió de lugar.</span>
        <span lang="en">The page you’re looking for doesn’t exist or has moved.</span>
      </p>

      <nav className="nf-links" aria-label="Volver · Go back">
        <Link href="/" className="btn btn-tierra">Volver al inicio · Back to home</Link>
        <Link href="/prensa" className="btn">Prensa · Press</Link>
        <Link href="/sponsors" className="btn">Sponsors</Link>
      </nav>
    </main>
  );
}
