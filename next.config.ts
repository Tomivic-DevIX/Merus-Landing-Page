import type { NextConfig } from "next";

// The admin console is a separate Vercel project, served under one path of this domain. Both values
// are set in Vercel and kept out of this public repository. With either one missing, nothing is passed on.
const ADMIN_PATH = (process.env.ADMIN_PATH || "").replace(/^\/*|\/+$/g, "");
const ADMIN_ORIGIN = (process.env.ADMIN_ORIGIN || "").replace(/\/+$/, "");
const ADMIN_ON = Boolean(ADMIN_PATH && ADMIN_ORIGIN);

const nextConfig: NextConfig = {
  /* config options here */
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
  async rewrites() {
    if (!ADMIN_ON) return [];
    return {
      // Before the pages: /[region]/[lang] would otherwise answer the console's login page with a 404.
      beforeFiles: [
        { source: `/${ADMIN_PATH}`, destination: `${ADMIN_ORIGIN}/${ADMIN_PATH}/` },
        { source: `/${ADMIN_PATH}/:path+`, destination: `${ADMIN_ORIGIN}/${ADMIN_PATH}/:path+` },
        // The console's own scripts and styles. This site has nothing under /assets.
        { source: "/assets/:path+", destination: `${ADMIN_ORIGIN}/assets/:path+` },
      ],
      afterFiles: [],
      fallback: [],
    };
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
