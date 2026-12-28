import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server in .next/standalone, for the Docker image.
  output: "standalone",
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  async redirects() {
    const pages = "ride|send|business|drive|prices|about|get-app|privacy|terms|delete-account|accessibility|styles";
    return [
      { source: "/", destination: "/ng/en", permanent: false },
      { source: "/ng", destination: "/ng/en", permanent: false },
      { source: `/:page(${pages})/:rest*`, destination: "/ng/en/:page/:rest*", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
