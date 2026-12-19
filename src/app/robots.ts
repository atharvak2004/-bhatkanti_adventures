import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// AI crawlers and assistants, named so it is explicit they are welcome:
// they read the site to answer questions like "treks near Pune" and link back to it.
const aiCrawlers = [
  // OpenAI (ChatGPT search, training, and pages a user asks ChatGPT to open)
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic (Claude)
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google Gemini and AI Overviews, Apple Intelligence
  "Google-Extended",
  "Applebot-Extended",
  // Microsoft Copilot uses Bingbot; Meta AI, Amazon, DuckDuckGo, Mistral, Common Crawl
  "Bingbot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
