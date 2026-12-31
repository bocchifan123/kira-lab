import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isGithubPages
    ? {
        output: "export",
        basePath: "/kira-lab",
        assetPrefix: "/kira-lab",
        trailingSlash: true,
        images: {
          unoptimized: true,
        },
        cacheComponents: false,
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? "/kira-lab" : "",
    NEXT_PUBLIC_STATIC_EXPORT: isGithubPages ? "true" : "",
  },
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
