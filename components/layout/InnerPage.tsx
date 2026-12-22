import type { ReactNode } from 'react';
import Footer from '@/components/layout/Footer';
import Nav from '@/components/layout/Nav';
import Lightbox from '@/components/ui/Lightbox';
import Rows from '@/components/ui/Rows';
import Support from '@/components/ui/Support';
import { Mask } from '@/components/ui/Words';
import { UI } from '@/lib/content/ui';
import type { Lang, PageKey } from '@/lib/i18n';

/** Armazón de las páginas internas: menú, portada sobre papel (título, datos y afiche), contenido y pie. */
export default function InnerPage({
  page,
  lang,
  title,
  intro,
  meta,
  poster,
  children,
}: {
  page: PageKey;
  lang: Lang;
  title: ReactNode;
  intro: string;
  meta: readonly (readonly [string, string] | readonly string[])[];
  poster: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="inner">
      <Nav page={page} lang={lang} />
      <div className="sheet paper">
        <header className="cover">
          <div className="cover-txt">
            <Mask as="h1">{title}</Mask>
            <p className="cover-intro rv">{intro}</p>
            <Rows className="meta" rows={meta as readonly [string, string][]} />
            <div className="rv">
              <Support lang={lang} />
            </div>
          </div>
          <div className="cover-fig">{poster}</div>
        </header>
        <main>
          {children}
          <div className="sheet-end" />
        </main>
      </div>
      <Footer lang={lang} />
      <Lightbox labels={UI[lang].lightbox} />
    </div>
  );
}
