/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow SVG files to be served via next/image
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Speed up compilation by disabling source maps in production
  productionBrowserSourceMaps: false,

  // Compress output for faster load
  compress: true,
};

export default nextConfig;