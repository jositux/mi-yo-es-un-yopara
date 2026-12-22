import Link from 'next/link';
import MadeBy from '@/components/layout/MadeBy';
import Logo from '@/components/ui/Logo';
import Support from '@/components/ui/Support';
import { UI } from '@/lib/content/ui';
import { faqHref, ROUTES, type Lang } from '@/lib/i18n';
import { EMAIL } from '@/lib/site';

/** Pie oscuro: queda fijo debajo y el papel de la página se desliza descubriéndolo. */
export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="sfoot dark">
      <Link href={ROUTES.home[lang]} className="sfoot-logo" aria-label="Mi yo es un yopará">
        <Logo lazy />
      </Link>
      <Support lang={lang} />
      <p className="sfoot-meta">
        <Link href={faqHref(lang)}>{UI[lang].faq}</Link>
        <span>{UI[lang].madeIn}</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <MadeBy lang={lang} />
    </footer>
  );
}
