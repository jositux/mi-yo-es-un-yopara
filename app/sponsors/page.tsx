import type { Metadata } from 'next';
import SponsorsPage from '@/components/SponsorsPage';
import { OG_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sponsors',
  description:
    'Sé sponsor de Mi yo es un yopará: 2 años de presencia de tu marca, estreno en sala IMAX en mayo de 2027 y circuito de festivales 2027–2028.',
  alternates: { canonical: '/sponsors', languages: { es: '/sponsors', en: '/en/sponsors' } },
  openGraph: {
    url: '/sponsors',
    title: 'Sé sponsor de Mi yo es un yopará',
    description: '2 años de presencia de marca, estreno IMAX en mayo de 2027 y festivales 2027–2028.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <SponsorsPage lang="es" />;
}
