import type { Metadata } from 'next';
import SponsorsPage from '@/components/SponsorsPage';

export const metadata: Metadata = {
  title: 'Sponsors (EN)',
  description: 'Sponsor Mi yo es un yopará: two years of brand visibility, IMAX premiere in May 2027 and a 2027–2028 festival circuit.',
  alternates: { languages: { es: '/sponsors' } },
};

export default function Page() {
  return <SponsorsPage lang="en" />;
}
