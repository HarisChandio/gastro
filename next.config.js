/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features for Supabase SSR
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000'],
    },
  },
}

module.exports = nextConfig
