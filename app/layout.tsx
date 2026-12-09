import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { POSTER_H, SITE_URL } from '@/lib/data';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Mi yo es un yopará · Cortometraje', template: '%s · Mi yo es un yopará' },
  description:
    'Cortometraje experimental de Josi Guaimas basado en el poema de Cristino Bogado. Animación 3D e imagen real desde la Triple Frontera. Hecho en Oberá, Misiones.',
  openGraph: {
    title: 'Mi yo es un yopará',
    description: 'Un poema audiovisual sobre la identidad mestiza de la Triple Frontera.',
    images: [{ url: POSTER_H, width: 1200, height: 800 }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', images: [POSTER_H] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
