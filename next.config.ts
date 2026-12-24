import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Fly.io Docker image.
  output: "standalone",
  // games.vaidehiagarwalla.com is a games hub; this app is the featured game.
  async redirects() {
    return [
      { source: "/", destination: "/orient-express", permanent: false },
    ];
  },
  // The bomb manual is one static page: public/bomb/index.html.
  async rewrites() {
    return [{ source: "/bomb", destination: "/bomb/index.html" }];
  },
};

export default nextConfig;
