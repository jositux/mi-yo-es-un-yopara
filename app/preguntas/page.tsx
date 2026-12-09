import type { Metadata } from 'next';
import FaqPage from '@/components/FaqPage';
import { OG_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description:
    'Qué es Mi yo es un yopará, qué significa yopará, de qué trata, quién es Cristino Bogado, cuándo se estrena y cómo ser sponsor.',
  alternates: { canonical: '/preguntas', languages: { es: '/preguntas', en: '/en/faq' } },
  openGraph: { url: '/preguntas', title: 'Mi yo es un yopará · Preguntas frecuentes', images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
};

export default function Page() {
  return <FaqPage lang="es" />;
}
