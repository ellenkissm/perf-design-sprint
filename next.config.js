/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/perf-design-sprint',
  assetPrefix: '/perf-design-sprint/',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig