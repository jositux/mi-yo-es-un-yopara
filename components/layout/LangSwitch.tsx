import { UI } from '@/lib/content/ui';
import { ROUTES, type Lang, type PageKey } from '@/lib/i18n';

/** EN | ES: lleva a la misma página en el otro idioma. Son <a> comunes porque cada idioma tiene su propio <html lang>. */
export default function LangSwitch({ lang, page }: { lang: Lang; page: PageKey }) {
  return (
    <div className="lang" role="group" aria-label={UI[lang].langs}>
      {(['en', 'es'] as const).map((l) => (
        <a key={l} href={ROUTES[page][l]} className={lang === l ? 'on' : undefined} hrefLang={l} aria-current={lang === l ? 'true' : undefined}>
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
