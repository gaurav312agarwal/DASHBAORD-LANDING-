/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    const P2P_URL = process.env.NEXT_PUBLIC_P2P_URL || 'https://dashboard-483a.vercel.app';
    const CFO_URL = process.env.NEXT_PUBLIC_CFO_URL || 'https://dashboard-liart-sigma-91.vercel.app';
    const SEO_URL = process.env.NEXT_PUBLIC_SEO_URL;

    const rules = [];
    if (P2P_URL) rules.push({ source: '/p2p/:path*', destination: `${P2P_URL}/:path*` });
    if (CFO_URL) rules.push({ source: '/cfo/:path*', destination: `${CFO_URL}/:path*` });
    if (SEO_URL) rules.push({ source: '/seo/:path*', destination: `${SEO_URL}/:path*` });
    return rules;
  },
}

export default nextConfig
