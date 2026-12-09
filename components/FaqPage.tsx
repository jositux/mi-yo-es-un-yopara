import Link from 'next/link';
import { Footer, Nav } from '@/components/ui';
import { FAQ_EN, FAQ_ES } from '@/lib/faq';
import { SITE_URL } from '@/lib/data';

type Lang = 'es' | 'en';

const T = {
  es: {
    title: 'Preguntas frecuentes',
    lead: 'Lo esencial sobre Mi yo es un yopará: qué es, de qué trata, cuándo se estrena y cómo acompañarlo.',
    more: 'Para más información, imágenes y créditos completos, visitá el',
    press: 'press kit',
    url: '/preguntas',
    pressHref: '/prensa',
  },
  en: {
    title: 'Frequently asked questions',
    lead: 'The essentials about Mi yo es un yopará: what it is, what it is about, when it premieres and how to support it.',
    more: 'For more information, images and full credits, see the',
    press: 'press kit',
    url: '/en/faq',
    pressHref: '/en/press',
  },
};

export default function FaqPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const faq = lang === 'es' ? FAQ_ES : FAQ_EN;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    url: `${SITE_URL}${t.url}`,
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <div className="inner" lang={lang}>
      <Nav lang={lang} esHref="/preguntas" enHref="/en/faq" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="faq">
        <header className="faq-head">
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
        </header>

        <div className="faq-list">
          {faq.map(({ q, a }, i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>

        <p className="faq-more">
          {t.more} <Link href={t.pressHref}>{t.press}</Link>.
        </p>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
