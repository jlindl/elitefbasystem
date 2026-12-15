import type { MetadataRoute } from "next";

import { absoluteUrl } from "./lib/blog-config";

// Crawl the public site; keep out of the member area, sign-in and APIs. /checkout stays
// crawlable so search engines can read its noindex (a blocked URL that is linked from the
// home page can still be indexed without its content).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/auth/", "/dashboard", "/verify", "/certificate-pattern"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
