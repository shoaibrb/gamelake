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
  // Types and lint are checked by scripts/release-check.mjs (tsc + eslint) before every push to main. Next's own pass repeated
  // them inside the build and, with twelve locales, pushed it past 8 GB, the memory of Cloudflare's build machines (20 Nov 2026:
  // the build was OOM-killed at "checking validity of types"; without it the build peaks at ~4.9 GB).
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BUILD: buildId(), NEXT_PUBLIC_BUILD_AT: new Date().toISOString() },
  // One script file per game (src/games/<id>/), so a game page loads only its own game and not
  // every game's code. Shared code (games/shared, games/cards ...) stays in the common files.
  webpack(config, { isServer }) {
    if (!isServer) {
      const groups = config.optimization.splitChunks.cacheGroups;
      // Mini Golf's 3D libraries go with Mini Golf (its own download, nothing else loads them)
      groups.golf3d = {
        test: /[\\/]node_modules[\\/](three|clipper-lib)[\\/]/,
        name: "game-minigolf",
        chunks: "all",
        enforce: true,
        priority: 60,
      };
      groups.perGame = {
        test: /[\\/]src[\\/]games[\\/](?!shared[\\/]|cards[\\/])[^\\/]+[\\/]/,
        name(module: { resource?: string }) {
          const m = /[\\/]src[\\/]games[\\/]([^\\/]+)[\\/]/.exec(module.resource ?? "");
          return `game-${m ? m[1] : "x"}`;
        },
        chunks: "all",
        enforce: true,
        priority: 50,
      };
    }
    return config;
  },
};

export default nextConfig;
