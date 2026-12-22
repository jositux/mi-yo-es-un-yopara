import InlineTeaser from '@/components/ui/InlineTeaser';
import { UI } from '@/lib/content/ui';
import type { Lang } from '@/lib/i18n';

/** Teaser de las páginas internas, con su título debajo. */
export default function Teaser({ title, lang }: { title: string; lang: Lang }) {
  return (
    <div className="vid rv">
      <InlineTeaser label={UI[lang].watchTeaser} />
      <p className="vid-title">{title}</p>
    </div>
  );
}
