import createMDX from '@next/mdx'

const withMDX = createMDX()

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // mdxRs: true,
  },
  // Configure `pageExtensions`` to include MDX files
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // Film Meter's standalone app pages live in public/film-meter
  async redirects() {
    return [
      { source: '/film-meter', destination: '/film-meter/support', permanent: false }
    ]
  },
  async rewrites() {
    return [
      {
        source: '/film-meter/:page(privacy|support)',
        destination: '/film-meter/:page/index.html'
      }
    ]
  }
  // Optionally, add any other Next.js config below
}

export default withMDX(nextConfig)
