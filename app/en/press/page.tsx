import type { Metadata } from 'next';
import PressPage from '@/components/PressPage';
import { OG_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Press kit',
  description:
    'Press kit for Mi yo es un yopará, an audiovisual essay by Josi Guaimas: synopsis, technical sheet, posters, high-resolution stills, music, director and credits.',
  alternates: { canonical: '/en/press', languages: { es: '/prensa', en: '/en/press' } },
  openGraph: {
    url: '/en/press',
    locale: 'en_US',
    title: 'Mi yo es un yopará · Press kit',
    description: 'Synopsis, technical sheet, posters, high-resolution stills, music and credits.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <PressPage lang="en" />;
}
