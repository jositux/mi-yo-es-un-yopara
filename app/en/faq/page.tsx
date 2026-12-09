import type { Metadata } from 'next';
import FaqPage from '@/components/FaqPage';
import { OG_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Frequently asked questions',
  description:
    'What Mi yo es un yopará is, what yopará means, what the film is about, who Cristino Bogado is, when it premieres and how to become a sponsor.',
  alternates: { canonical: '/en/faq', languages: { es: '/preguntas', en: '/en/faq' } },
  openGraph: {
    url: '/en/faq',
    locale: 'en_US',
    title: 'Mi yo es un yopará · FAQ',
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <FaqPage lang="en" />;
}
