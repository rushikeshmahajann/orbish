import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Browsers and crawlers ask for /favicon.ico whatever the <link> tags say;
    // answer with the generated favicon (app/icon.tsx) instead of a 404.
    return [{ source: "/favicon.ico", destination: "/icon/32" }];
  },
};

export default nextConfig;
