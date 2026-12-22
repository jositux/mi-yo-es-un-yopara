export type Lang = 'es' | 'en';
export type PageKey = 'home' | 'press' | 'sponsors';

/** Dirección de cada página en cada idioma: una sola fuente para el menú, el sitemap, hreflang y llms.txt. */
export const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en' },
  press: { es: '/prensa', en: '/en/press' },
  sponsors: { es: '/sponsors', en: '/en/sponsors' },
};
export const FAQ_HASH = '#preguntas';
export const faqHref = (lang: Lang) => (lang === 'es' ? `/${FAQ_HASH}` : `/en${FAQ_HASH}`);
