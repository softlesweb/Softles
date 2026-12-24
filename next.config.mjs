/** @type {import('next').NextConfig} */
import createBundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig = withBundleAnalyzer({
  // Required by @softles/reviews, which caches reviews with 'use cache'.
  cacheComponents: true,
  // Copyright year, fixed at build time (see CopyrightYear).
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  async redirects() {
    return [
      // The Web Apps page moved to a shorter address.
      { source: '/web-app-development', destination: '/web-apps', permanent: true },
      // Blog is in "coming soon" mode: send any post URL back to the blog page.
      { source: '/blog/:slug', destination: '/blog', permanent: false },
    ];
  },
});

export default nextConfig;
