import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The profiles already link to the home URL. Keep their campaign query,
  // including on older posts, without changing other visitors' home page.
  async redirects() {
    return [["youtube", "profile"], ["instagram", "ig_profile"]].map(([channel, content]) => ({
      source: "/",
      has: [
        { type: "query" as const, key: "utm_source", value: channel },
        { type: "query" as const, key: "utm_medium", value: "social" },
        { type: "query" as const, key: "utm_campaign", value: "study_tools" },
        { type: "query" as const, key: "utm_content", value: content },
      ],
      destination: "/cbt/video/",
      permanent: false,
    }));
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    }];
  },
  // Keep dynamic titles and canonicals in the initial head for Googlebot and the SE audit.
  // Keep the upstream list intact; test-seo-bot-policy checks it on upgrades.
  htmlLimitedBots: /[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|SEBot-WA|Googlebot|OAI-SearchBot|ChatGPT-User|PerplexityBot/i,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
