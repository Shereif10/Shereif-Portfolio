import type { NextConfig } from "next";

// The GitHub Pages site is served from /Shereif-Portfolio. Preview builds can
// override both values (NEXT_BASE_PATH / NEXT_ASSET_PREFIX) so the same source
// can be published somewhere else without touching the live deployment.
const basePath = process.env.NEXT_BASE_PATH ?? "/Shereif-Portfolio";
const assetPrefix = process.env.NEXT_ASSET_PREFIX || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix,

  poweredByHeader: false,

  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
