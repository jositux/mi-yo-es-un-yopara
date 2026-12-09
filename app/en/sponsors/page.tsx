import type { Metadata } from 'next';
import SponsorsPage from '@/components/SponsorsPage';
import { OG_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sponsors (English)',
  description:
    'Sponsor Mi yo es un yopará, an audiovisual essay by Josi Guaimas: two years of brand visibility, IMAX premiere in May 2027 and a 2027–2028 festival circuit.',
  alternates: { canonical: '/en/sponsors', languages: { es: '/sponsors', en: '/en/sponsors' } },
  openGraph: {
    url: '/en/sponsors',
    locale: 'en_US',
    title: 'Sponsor Mi yo es un yopará',
    description: 'Two years of brand visibility, IMAX premiere in May 2027 and festivals in 2027–2028.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <SponsorsPage lang="en" />;
}
