import '@/styles/home.css';
import Credits from '@/components/home/Credits';
import Divider from '@/components/home/Divider';
import HomeFx from '@/components/home/effects/HomeFx';
import Hero from '@/components/home/Hero';
import Poem from '@/components/home/Poem';
import Reel from '@/components/home/Reel';
import Story from '@/components/home/Story';
import TeaserStage from '@/components/home/TeaserStage';
import Nav from '@/components/layout/Nav';
import Lightbox from '@/components/ui/Lightbox';
import { UI } from '@/lib/content/ui';
import type { Lang } from '@/lib/i18n';

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <div className="home">
      <Nav page="home" lang={lang} />
      <main>
        <Hero lang={lang} />
        <TeaserStage lang={lang} />
        <Poem lang={lang} />
        <Story lang={lang} />
        <Reel lang={lang} />
        <Divider lang={lang} />
        <Credits lang={lang} />
      </main>
      <HomeFx />
      <Lightbox labels={UI[lang].lightbox} />
    </div>
  );
}
