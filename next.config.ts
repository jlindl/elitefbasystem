import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
  async redirects() {
    return [
      // Merged into the GTIN exemption guide (17 Dec 2026): both answered the same question, how to
      // list without a barcode, so the newer post's extra detail moved across and its URL points there.
      {
        source: "/blog/how-to-list-on-amazon-without-a-barcode-as-a-uk-beginner",
        destination: "/blog/amazon-gtin-exemption-uk-for-bundle-listings-without-a-barcode",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
