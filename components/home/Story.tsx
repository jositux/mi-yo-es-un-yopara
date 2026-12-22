import { Scrub } from '@/components/ui/Words';
import { HOME } from '@/lib/content/home';
import type { Lang } from '@/lib/i18n';

/** 4. Storyline con miniaturas dentro de la frase. */
export default function Story({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  return (
    <section className="story">
      <aside className="story-meta rv">
        <b>14:44 min</b>
        <span>{t.aside[0]}</span>
        <span>{t.aside[1]}</span>
      </aside>
      <Scrub className="story-big">{t.story}</Scrub>
      <p className="story-p rv">{t.storyP}</p>
    </section>
  );
}
