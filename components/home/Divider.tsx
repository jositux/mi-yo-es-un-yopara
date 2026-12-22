import { HOME } from '@/lib/content/home';
import type { Lang } from '@/lib/i18n';

/** 6. Divisor a pantalla completa antes de los créditos. */
export default function Divider({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  return (
    <figure className="divider" id="divisor">
      <img src="/img/stills/criatura-sobre-la-piel.jpg" alt={t.dividerAlt} loading="lazy" decoding="async" width={1672} height={941} />
    </figure>
  );
}
