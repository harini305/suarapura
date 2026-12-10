/** @type {import('next').NextConfig} */
const old = (paths, destination, permanent = true) =>
  paths.map((source) => ({ source, destination, permanent }));

const nextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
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
