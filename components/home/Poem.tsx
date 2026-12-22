import { Scrub } from '@/components/ui/Words';
import { HOME } from '@/lib/content/home';
import type { Lang } from '@/lib/i18n';

/** 3. Poema: las dos líneas se encienden palabra por palabra. */
export default function Poem({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  return (
    <section className="poem" id="poema">
      <blockquote>
        <Scrub>{t.lines[0]}</Scrub>
        <Scrub>{t.lines[1]}</Scrub>
        <cite className="rv">Cristino Bogado</cite>
      </blockquote>
    </section>
  );
}
