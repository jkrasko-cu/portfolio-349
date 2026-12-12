import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to plain static files in ./out. Any static host works:
  // GitHub Pages, Netlify, Vercel, or your school's web space.
  //
  // Note: create-next-app also turned on `cacheComponents` and
  // `partialPrefetching`. Those need a running Node server (they stream
  // dynamic content at request time), so they can't be combined with
  // `output: "export"`. A portfolio is 100% static, so we don't need them.
  output: "export",
  // Emit /projects/unpeeler/index.html instead of /projects/unpeeler.html,
  // which most static hosts serve correctly without extra config.
  trailingSlash: true,
};

export default nextConfig;
