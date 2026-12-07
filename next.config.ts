import { readFileSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

/**
 * Slugs that exist under each dynamic section. Kept as JSON so this file has
 * no TypeScript imports; `pnpm test` fails if it drifts from the data
 * (see src/lib/route-slugs.test.ts).
 */
const known = JSON.parse(
  readFileSync(path.join(process.cwd(), "src/data/route-slugs.json"), "utf8"),
) as { guides: string[]; lawyers: string[] };

/** Matches any single path segment that is not one of the known slugs. */
const unknown = (slugs: string[]) =>
  `((?!(?:${slugs.join("|") || "__none__"})$)[^/]+)`;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Addresses the domain served from 2003 to 2016.
    return [
      { source: "/index.htm", destination: "/", permanent: true },
      { source: "/indexsp.htm", destination: "/", permanent: true },
      { source: "/infoformen.htm", destination: "/lawyers", permanent: true },
      { source: "/privacy-policyen.htm", destination: "/privacy", permanent: true },
    ];
  },
  async rewrites() {
    // An unknown slug under a dynamic route would otherwise answer 200 on its
    // first request. Send it to a page that prerenders with status 404.
    return {
      beforeFiles: [
        {
          source: `/guides/:slug${unknown(known.guides)}`,
          destination: "/not-found-page",
        },
        {
          source: `/lawyers/:slug${unknown(known.lawyers)}`,
          destination: "/not-found-page",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

const withMDX = createMDX({
  options: {
    // Plugin names as strings so Turbopack can load them.
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
