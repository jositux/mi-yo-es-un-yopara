import type { Metadata } from 'next';
import PressPage from '@/components/PressPage';
import { OG_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Prensa · Press kit',
  description:
    'Press kit de Mi yo es un yopará, ensayo audiovisual de Josi Guaimas: sinopsis, ficha técnica, afiches, fotogramas en alta, música, director y créditos.',
  alternates: { canonical: '/prensa', languages: { es: '/prensa', en: '/en/press' } },
  openGraph: {
    url: '/prensa',
    title: 'Mi yo es un yopará · Press kit',
    description: 'Sinopsis, ficha técnica, afiches, fotogramas en alta, música y créditos.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <PressPage />;
}
