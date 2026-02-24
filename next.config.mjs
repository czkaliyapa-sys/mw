/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Optimize bundle size
  compress: true,
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  // Reduce output size
  swcMinify: true,
}

export default nextConfig
