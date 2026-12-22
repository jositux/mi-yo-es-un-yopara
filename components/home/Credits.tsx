import Faq from '@/components/home/Faq';
import MadeBy from '@/components/layout/MadeBy';
import Logo from '@/components/ui/Logo';
import Rows from '@/components/ui/Rows';
import Support from '@/components/ui/Support';
import { Mask } from '@/components/ui/Words';
import { credit, CREDITS, role, thanksList } from '@/lib/content/credits';
import { HOME } from '@/lib/content/home';
import type { Lang } from '@/lib/i18n';

const LEAD_ROLES = ['Guion y dirección', 'Poema y voz en off', 'Producción general'];
const LEAD = LEAD_ROLES.map((r) => CREDITS.find(([k]) => k === r)!).filter(Boolean);
const MUSIC = CREDITS.filter(([r]) => r.startsWith('Música'));
const TEAM = CREDITS.filter(([r]) => !LEAD_ROLES.includes(r) && !r.startsWith('Música'));

/** El nombre con el mismo tamaño que el resto; el detalle (temas, licencias) más chico. */
function MusicCredit({ text }: { text: string }) {
  const cut = [text.indexOf(' · '), text.indexOf('. ')].filter((x) => x > 0).sort((x, y) => x - y)[0];
  if (!cut) return <>{text}</>;
  const dot = text[cut] === '.';
  return (
    <>
      {text.slice(0, cut + (dot ? 1 : 0))}
      <small>{text.slice(cut + (dot ? 2 : 3))}</small>
    </>
  );
}

/** 7. Cierre oscuro: créditos, agradecimientos, ficha, preguntas frecuentes y apoyo. */
export default function Credits({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  const thanks = thanksList(lang);
  return (
    <section className="credits" aria-label={t.creditsLabel}>
      <div className="credits-in">
        <Logo alt="Mi yo es un yopará" className="credits-logo rv" lazy />

        <dl className="lead">
          {LEAD.map(([r, n]) => (
            <div key={r} className="rv">
              <dt>{role(r, lang)}</dt>
              <dd>{credit(n, lang)}</dd>
            </div>
          ))}
        </dl>

        <Rows rows={TEAM.map(([r, n]) => [role(r, lang), credit(n, lang)])} />
        <Rows className="rows music" rows={MUSIC.map(([r, n]) => [role(r, lang), <MusicCredit key={r} text={credit(n, lang)} />])} />

        <div className="thanks">
          <Mask as="h3">{t.thanks}</Mask>
          <ul className="stg">
            {thanks.map(({ name, org }, i) => (
              <li key={name} className={org ? 'org' : undefined}>
                {name}
                {!org && i < thanks.length - 1 && <span className="sep-m">, </span>}
              </li>
            ))}
          </ul>
        </div>

        <Mask as="p" className="dedic">{t.dedic}</Mask>
        <Rows className="ficha" rows={t.ficha as [string, string][]} />
        <Faq lang={lang} />

        <div className="close">
          <Support lang={lang} />
        </div>
        <MadeBy lang={lang} />
      </div>
    </section>
  );
}
