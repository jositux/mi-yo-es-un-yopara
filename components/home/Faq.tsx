import Link from 'next/link';
import { Mask } from '@/components/ui/Words';
import { FAQ } from '@/lib/content/faq';
import { HOME } from '@/lib/content/home';
import { UI } from '@/lib/content/ui';
import { ROUTES, type Lang } from '@/lib/i18n';

/** Preguntas frecuentes, dentro del cierre oscuro. El mismo texto alimenta los datos estructurados y llms-full.txt. */
export default function Faq({ lang }: { lang: Lang }) {
  const t = HOME[lang].faq;
  return (
    <section className="faq" id="preguntas" aria-labelledby="faq-t">
      <header className="faq-head">
        <Mask id="faq-t">{t.title}</Mask>
        <p className="rv">{t.lead}</p>
        <p className="faq-more rv">
          {t.more} <Link href={ROUTES.press[lang]}>{UI[lang].press}</Link>.
        </p>
      </header>
      <div className="faq-list stg">
        {FAQ[lang].map(({ q, a }, i) => (
          <details key={q} open={i === 0}>
            <summary>
              {q}
              <i aria-hidden="true" />
            </summary>
            <div className="faq-a">
              <p>{a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
