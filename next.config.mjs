/** @type {import('next').NextConfig} */

// Fail the build loudly when a production deploy is missing required env
// vars, instead of silently shipping an empty site with fallback content.
if (process.env.VERCEL && process.env.NODE_ENV === 'production') {
  const required = ['NEXT_PUBLIC_SANITY_PROJECT_ID', 'NEXT_PUBLIC_SANITY_DATASET']
  const missing = required.filter((name) => !process.env[name])
  if (missing.length > 0) {
    throw new Error(
      `Build failed: missing required environment variables: ${missing.join(', ')}. ` +
        'Add them in Vercel → Settings → Environment Variables and rebuild.',
    )
  }
}

const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

export default nextConfig
