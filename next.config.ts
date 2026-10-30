import type { NextConfig } from "next";
import { execSync } from "node:child_process";

function buildId() {
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "dev";
  }
}

/**
 * GameLake is exported as a static site (HTML, CSS, JS and game files only),
 * so it can be served from a CDN with no server to scale.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BUILD: buildId() },
};

export default nextConfig;
