/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // remotePatterns allows Next.js Image component to load images from external domains
    // This is a security feature - Next.js blocks external images by default
    remotePatterns: [
      {
        protocol: 'https', // Only allow HTTPS (secure) connections
        hostname: 'rickandmortyapi.com', // The domain name (without protocol)
        // pathname uses glob patterns to match URL paths
        // ** is a "globstar" - matches zero or more directories/files recursively
        // This pattern matches: /api/character/avatar/1.jpeg, /api/character/avatar/2.png, etc.
        pathname: '/api/character/avatar/**',
      },
    ],
  },
};

export default nextConfig;
