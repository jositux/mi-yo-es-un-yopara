import type { Metadata } from 'next';
import SponsorsPage from '@/components/SponsorsPage';

export const metadata: Metadata = {
  title: 'Sponsors',
  description: 'Sé sponsor de Mi yo es un yopará: 2 años de presencia de tu marca, estreno en IMAX en mayo de 2027 y circuito de festivales 2027–2028.',
  alternates: { languages: { en: '/en/sponsors' } },
};

export default function Page() {
  return <SponsorsPage lang="es" />;
}
