import 'lenis/dist/lenis.css';
import '@/styles/globals.css';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Instrument_Serif, Pragati_Narrow } from 'next/font/google';
import type { ReactNode } from 'react';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import Motion from '@/components/effects/Motion';
import PageTransition from '@/components/layout/PageTransition';
import type { Lang } from '@/lib/i18n';

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Pragati_Narrow({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-sans', display: 'swap' });

// Activa las apariciones al hacer scroll antes del primer pintado (evita parpadeos).
const FX = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('fx')}catch(e){}`;

/**
 * Documento base, compartido por los dos idiomas. Cada idioma tiene su propio layout raíz
 * (app/(es) y app/(en)) para que <html lang> salga bien desde el servidor, sin depender de JavaScript.
 */
export default function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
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
