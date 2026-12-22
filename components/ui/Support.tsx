import { UI } from '@/lib/content/ui';
import type { Lang } from '@/lib/i18n';

const LOGO_IAAVIM = '/img/logo-iaavim-blanco.png';

/** Apoyo institucional. data-sponsor registra en Analytics las vistas y los clics del logo. */
export default function Support({ lang }: { lang: Lang }) {
  return (
    <div className="support">
      <span>{UI[lang].supportedBy}</span>
      <a className="support-link" href="https://www.iaavim.gob.ar/" target="_blank" rel="noopener" data-sponsor="IAAviM">
        <img src={LOGO_IAAVIM} alt="Gobierno de Misiones · Instituto de Artes Audiovisuales de Misiones (IAAviM)" width={1200} height={201} />
      </a>
    </div>
  );
}
