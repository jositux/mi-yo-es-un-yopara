import type { Lang, PageKey } from '@/lib/i18n';
import { pageGraph } from '@/lib/seo/jsonld';

/** Escribe en la página los datos estructurados que arma lib/seo/jsonld.ts. */
export default function JsonLd({ page, lang }: { page: PageKey; lang: Lang }) {
  const json = JSON.stringify(pageGraph(page, lang)).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
