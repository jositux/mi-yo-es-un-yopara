import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import JsonLd from '@/components/JsonLd';
import { OG_IMAGE } from '@/lib/data';
import '../home.css';

export const metadata: Metadata = {
  title: { absolute: 'Mi yo es un yopará · An audiovisual essay by Josi Guaimas' },
  description:
    'An audiovisual essay by Josi Guaimas based on the poem of the same name by Cristino Bogado. Animation and live action about the mixed identity of the Triple Frontier. Made in Oberá, Misiones, Argentina.',
  alternates: { canonical: '/en', languages: { es: '/', en: '/en' } },
  openGraph: {
    url: '/en',
    locale: 'en_US',
    title: 'Mi yo es un yopará',
    description: 'An audiovisual essay about the mixed identity of the Triple Frontier, based on the poem by Cristino Bogado.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Mi yo es un yopará — an audiovisual essay by Josi Guaimas' }],
  },
};

export default function HomeEn() {
  return (
    <>
      <JsonLd lang="en" />
      <HomePage lang="en" />
    </>
  );
}
