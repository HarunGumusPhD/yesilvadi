/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for Hostinger shared hosting (no Node.js runtime).
  // Form submissions go to /api/leads.php (PHP backend) instead of /api/leads.
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  images: {
    // next/image requires a server runtime unless unoptimized is true.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**' }
    ]
  }
  // NOTE: custom headers() are not supported in output: 'export'.
  // Security headers are set via public/.htaccess instead.
};

export default nextConfig;
