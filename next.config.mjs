/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/sponsors-en', destination: '/en/sponsors', permanent: true },
      { source: '/prensa-mi-yo', destination: '/prensa', permanent: true },
    ];
  },
};

export default nextConfig;
