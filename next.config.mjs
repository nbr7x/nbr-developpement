/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // Nécessaire car le layout racine est sous app/[lang] (voir app/global-not-found.js).
    globalNotFound: true,
  },
  // Le français (langue par défaut) est servi à la racine, l'anglais sous /en.
  async redirects() {
    return [{ source: '/fr', destination: '/', permanent: true }];
  },
  async rewrites() {
    return [{ source: '/', destination: '/fr' }];
  },
};

export default nextConfig;
