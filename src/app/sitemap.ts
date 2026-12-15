import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://www.rushilkaul.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/work",
    "/lab",
    "/about",
    "/contact",
    "/colophon",
    "/resume/ai",
    "/resume/saas",
    "/resume/ops",
  ];

  const workSlugs = [
    "procurement-ai-agents",
    "kaneai",
    "voice-ai-platform",
    "saas-growth-pricing",
    "mogliexpress",
    "eauction-revival",
  ];

  const labSlugs = [
    "helm",
    "jobauto",
    "pathforge",
    "palav-ai",
    "idas",
    "railway-crossing-2018",
  ];

  const now = new Date("2026-12-14");

  return [
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...workSlugs.map((slug) => ({
      url: `${BASE_URL}/work/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...labSlugs.map((slug) => ({
      url: `${BASE_URL}/lab/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
