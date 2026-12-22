import type { Lang } from '@/lib/i18n';

/** Textos que se repiten en varias páginas. */
export const UI: Record<Lang, {
  supportedBy: string;
  lightbox: { close: string; prev: string; next: string };
  reel: { label: string; prev: string; next: string; of: string; unit: string };
  watchTeaser: string;
  press: string;
  faq: string;
  madeIn: string;
  developedBy: string;
  langs: string;
}> = {
  es: {
    supportedBy: 'Con el apoyo de',
    lightbox: { close: 'Cerrar', prev: 'Anterior', next: 'Siguiente' },
    reel: { label: 'Fotogramas', prev: 'Anterior', next: 'Siguiente', of: 'de', unit: 'fotogramas' },
    watchTeaser: 'Ver teaser',
    press: 'Prensa',
    faq: 'Preguntas frecuentes',
    madeIn: 'Hecho en Oberá, Misiones, Argentina',
    developedBy: 'Desarrollado por',
    langs: 'Idioma',
  },
  en: {
    supportedBy: 'Supported by',
    lightbox: { close: 'Close', prev: 'Previous', next: 'Next' },
    reel: { label: 'Stills', prev: 'Previous', next: 'Next', of: 'of', unit: 'stills' },
    watchTeaser: 'Watch teaser',
    press: 'Press',
    faq: 'FAQ',
    madeIn: 'Made in Oberá, Misiones, Argentina',
    developedBy: 'Developed by',
    langs: 'Language',
  },
};
