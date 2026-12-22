/** Datos fijos del sitio: dominio, contacto y archivos principales. */
export const SITE_URL = 'https://www.miyoesunyopara.com';
export const OG_IMAGE = '/img/og-mi-yo-es-un-yopara.jpg';
/**
 * ID de medición de Google Analytics 4. Viene de la variable NEXT_PUBLIC_GA_ID de Vercel,
 * cargada solo en Production: en las versiones de prueba y en local queda vacío y GA no carga.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

export const TEASER_MP4 = '/video/teaser-mi-yo-es-un-yopara.mp4';

export const TEASER_POSTER = '/img/stills/dunas-al-anochecer.jpg';
export const EMAIL = 'jm.guaimas@gmail.com';
export const PHONE = '+54 9 3755 655531';

export const POSTER_V = '/img/mi-yo-es-un-yopara-afiche-800x1200.jpg';
export const POSTER_H = '/img/mi-yo-es-un-yopara-afiche-horizontal-1200x800.jpg';
export const AUDIO_ALTAR = '/audio/leandro-yahni-final-kurusu-jegua.mp3';
