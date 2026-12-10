/** @type {import('next').NextConfig} */
const old = (paths, destination, permanent = true) =>
  paths.map((source) => ({ source, destination, permanent }));

const nextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // Static assets never change in place (a changed image gets a new file name), so browsers
  // and the CDN keep them for a year instead of revalidating on every visit.
  headers() {
    const year = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      { source: '/img/:path*', headers: year },
      { source: '/reels/:path*', headers: year },
      { source: '/brand/:path*', headers: year },
    ];
  },
  // Old suarapura.com URLs, mapped to the matching section (see docs/source-audit/02-page-inventory.md).
  redirects() {
    return [
      ...old(['/rooms/:path*'], '/#rooms'),
      ...old(['/facilities/:path*'], '/#experiences'),
      ...old(['/special-offers'], '/#offers'),
      ...old(['/gallery', '/activities'], '/#gallery'),
      ...old(['/contact', '/thank-you'], '/#stay'),
      // Ad landing pages: temporary until the owner confirms whether the ads keep running.
      ...old(['/lp1', '/lp2', '/lp3', '/lp4', '/landing-page', '/lpold'], '/', false),
      ...old(
        ['/about-us', '/restaurant', '/bar', '/spa', '/dining-venue', '/317-2', '/fasilities', '/gallery-3', '/blog', '/sample-page'],
        '/'
      ),
    ];
  },
};
export default nextConfig;
