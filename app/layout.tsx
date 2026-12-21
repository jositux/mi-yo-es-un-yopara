import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Instrument_Serif, Pragati_Narrow } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import PageTransition from '@/components/PageTransition';
import Motion from '@/components/Motion';
import { OG_IMAGE, SITE_URL } from '@/lib/data';

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Pragati_Narrow({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-sans', display: 'swap' });

// Activa las apariciones al hacer scroll antes del primer pintado (evita parpadeos).
// También fija el idioma del documento (es/en) según la ruta, para lectores de pantalla y buscadores.
const FX = `try{var d=document.documentElement;if(/^\\/en(\\/|$)/.test(location.pathname))d.lang='en';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('fx')}catch(e){}`;

const DESCRIPTION =
  'Ensayo audiovisual de Josi Guaimas basado en el poema homónimo de Cristino Bogado. Animación e imagen real sobre la identidad mestiza de la Triple Frontera. Hecho en Oberá, Misiones, Argentina.';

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
    'animación',
    'Triple Frontera',
    'Misiones',
    'Oberá',
    'guaraní',
    'cine argentino',
    'IAAviM',
    'Kurusu Jeguá',
  ],
  category: 'film',
  alternates: { canonical: '/', languages: { es: '/', en: '/en' } },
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

export const viewport: Viewport = { themeColor: '#EFE6D8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FX }} />
      </head>
      <body>
        <PageTransition />
        <Motion />
        {children}
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
