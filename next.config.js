/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Image optimization configuration
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    // Enable modern image formats
    formats: ['image/avif', 'image/webp'],
  },

  // Enable experimental features
  experimental: {
    // Optimize package imports for faster builds
    optimizePackageImports: ['framer-motion', '@sanity/client'],
  },
}

module.exports = nextConfig
