import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { OG_IMAGE, SITE_URL } from '@/lib/data';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

const DESCRIPTION =
  'Ensayo audiovisual de Josi Guaimas basado en el poema de Cristino Bogado. Animación 3D e imagen real sobre la identidad mestiza de la Triple Frontera. Hecho en Oberá, Misiones, Argentina.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Mi yo es un yopará · Ensayo audiovisual de Josi Guaimas', template: '%s · Mi yo es un yopará' },
  description: DESCRIPTION,
  applicationName: 'Mi yo es un yopará',
  authors: [{ name: 'Josi Guaimas' }],
  creator: 'Josi Guaimas',
  publisher: 'Josi Guaimas',
  keywords: [
    'Mi yo es un yopará',
    'Mi yo es un jopará',
    'yopará',
    'jopará',
    'Josi Guaimas',
    'Cristino Bogado',
    'ensayo audiovisual',
    'cortometraje',
    'cine experimental',
    'animación 3D',
    'Triple Frontera',
    'Misiones',
    'Oberá',
    'guaraní',
    'cine argentino',
    'IAAviM',
    'Kurusu Jeguá',
  ],
  category: 'film',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Mi yo es un yopará',
    locale: 'es_AR',
    title: 'Mi yo es un yopará',
    description: 'Un ensayo audiovisual sobre la identidad mestiza de la Triple Frontera, basado en el poema de Cristino Bogado.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Mi yo es un yopará — ensayo audiovisual de Josi Guaimas' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mi yo es un yopará',
    description: 'Ensayo audiovisual de Josi Guaimas basado en el poema de Cristino Bogado.',
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

export const viewport: Viewport = { themeColor: '#14100c' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
