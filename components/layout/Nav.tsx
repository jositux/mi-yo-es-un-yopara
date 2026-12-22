import Link from 'next/link';
import LangSwitch from '@/components/layout/LangSwitch';
import Logo from '@/components/ui/Logo';
import { UI } from '@/lib/content/ui';
import { ROUTES, type Lang, type PageKey } from '@/lib/i18n';

/**
 * Menú flotante en tres zonas: logo a la izquierda, píldoras al centro y EN | ES a la derecha.
 * El logo es blanco sobre video y fondos oscuros y se tiñe (on-light) sobre el papel.
 */
export default function Nav({ page, lang }: { page: PageKey; lang: Lang }) {
  const links: [PageKey, string][] = [
    ['press', UI[lang].press],
    ['sponsors', 'Sponsors'],
  ];
  return (
    <nav className={page === 'home' ? 'nav nav-home' : 'nav on-light'}>
      <Link href={ROUTES.home[lang]} className="nav-logo" aria-label="Mi yo es un yopará · Home" aria-current={page === 'home' ? 'page' : undefined}>
        <Logo />
      </Link>
      <div className="pills">
        {links.map(([key, label]) => (
          <Link key={key} href={ROUTES[key][lang]} className={page === key ? 'pill on' : 'pill'} aria-current={page === key ? 'page' : undefined}>
            {label}
          </Link>
        ))}
      </div>
      <LangSwitch lang={lang} page={page} />
    </nav>
  );
}
