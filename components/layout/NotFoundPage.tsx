import '@/styles/not-found.css';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import { ROUTES, type Lang } from '@/lib/i18n';

/** 404: la escena que quedó fuera del montaje. */
export default function NotFoundPage({ lang }: { lang: Lang }) {
  return (
    <main className="nf paper">
      <header className="nf-top">
        <Link href={ROUTES.home[lang]} aria-label="Mi yo es un yopará">
          <Logo alt="Mi yo es un yopará" />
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
        <Link href={ROUTES.home[lang]} className="btn btn-tierra">Volver al inicio · Back to home</Link>
        <Link href={ROUTES.press[lang]} className="btn">Prensa · Press</Link>
        <Link href={ROUTES.sponsors[lang]} className="btn">Sponsors</Link>
      </nav>
    </main>
  );
}
