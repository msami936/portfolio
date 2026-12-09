import type { NextConfig } from "next";

/**
 * Two build modes:
 * - Default (`next build`): full Next.js server build (Vercel, Node, etc.).
 * - Static export (`STATIC_EXPORT=true`): plain HTML/CSS/JS in `out/`, used for
 *   GitHub Pages. `NEXT_PUBLIC_BASE_PATH` serves the site under a sub-path
 *   (e.g. /portfolio on a project page).
 * Cache Components / partial prefetching stay off: static exports don't
 * support them, and the site is fully static anyway.
 */
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export", trailingSlash: true } : {}),
  basePath: basePath || undefined,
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
