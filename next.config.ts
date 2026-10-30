import type { NextConfig } from "next";

/**
 * GameLake is exported as a static site (HTML, CSS, JS and game files only),
 * so it can be served from a CDN with no server to scale.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
