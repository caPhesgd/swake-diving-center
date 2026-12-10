import type { MetadataRoute } from "next";
import { site, team, teamSlug } from "@/lib/site-data";

// Date each page's content last changed (YYYY-MM-DD). Update a page's date
// when you change its text, prices, or photos — search engines use this to
// decide when to re-crawl, and ignore it if it changes on every deploy.
const routes: Record<string, string> = {
  "": "2026-11-28",
  "/about": "2026-11-28",
  "/book": "2026-11-28",
  "/contact": "2026-11-18",
  "/faq": "2026-11-18",
  "/services": "2026-11-28",
  "/services/intro-to-freediving": "2026-11-28",
  "/services/fundive-with-guide": "2026-11-28",
  "/services/line-training": "2026-11-28",
  "/services/courses": "2026-11-28",
  "/locations/siquijor": "2026-11-18",
  "/dive-sites": "2026-11-29",
  "/privacy": "2026-12-10",
  // Team pages (/team/kc …): update this date when a bio or photo changes.
  ...Object.fromEntries(team.map((member) => [`/team/${teamSlug(member)}`, "2026-12-10"])),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(routes).map(([route, lastModified]) => ({
    url: `${site.baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route.startsWith("/services")
        ? 0.9
        : 0.8,
  }));
}
