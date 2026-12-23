/** @type {import('next').NextConfig} */
import createBundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig = withBundleAnalyzer({
  // Short, QR-friendly link that opens the quick-query pop-up on the homepage.
  // Query strings pass through, e.g. /query?src=qr -> /?query=1&src=qr
  async redirects() {
    return [
      { source: '/query', destination: '/?query=1', permanent: false },
      // The Web Apps page moved to a shorter address.
      { source: '/web-app-development', destination: '/web-apps', permanent: true },
    ];
  },
});

export default nextConfig;
