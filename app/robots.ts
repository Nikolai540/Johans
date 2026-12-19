import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// KI-Crawler ausdrücklich erlaubt, damit ChatGPT, Perplexity, Gemini und Claude die Seite zitieren können.
// Ein Bot mit eigenem Block liest den *-Block nicht mehr, deshalb steht /api/ in beiden.
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Google-Extended", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: aiBots, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
