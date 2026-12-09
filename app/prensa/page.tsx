import type { Metadata } from 'next';
import PressPage from '@/components/PressPage';

export const metadata: Metadata = {
  title: 'Prensa',
  description: 'Press kit de Mi yo es un yopará: sinopsis, ficha técnica, afiches, imágenes en alta, música, director y créditos.',
};

export default function Prensa() {
  return <PressPage />;
}
