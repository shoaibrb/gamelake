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
