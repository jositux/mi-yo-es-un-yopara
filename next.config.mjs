/** @type {import('next').NextConfig} */
const nextConfig = {
  // La 404 vive en app/global-not-found.tsx: hay un layout raíz por idioma
  experimental: { globalNotFound: true },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Imágenes, video y audio: cache larga en el navegador y en la CDN.
        source: '/:dir(img|video|audio|descargas)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/sponsors-en', destination: '/en/sponsors', permanent: true },
      { source: '/prensa-mi-yo', destination: '/prensa', permanent: true },
      // Las preguntas frecuentes ahora viven en la home de cada idioma
      { source: '/preguntas', destination: '/#preguntas', permanent: true },
      { source: '/en/faq', destination: '/en#preguntas', permanent: true },
    ];
  },
};

export default nextConfig;
