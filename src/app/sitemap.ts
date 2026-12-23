import type { MetadataRoute } from "next";
import { NAV } from "@/components/docs/nav";
import { ORB_STATES } from "@/lib/orbs/config";
import { SITE } from "@/lib/site";

/** Every public page: home, the docs (from the sidebar, so a new page is listed automatically) and one page per orb. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE.url}${path}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    ...NAV.flatMap((s) => s.items).map(({ href: path }) => ({ url: url(path), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...Object.keys(ORB_STATES).map((state) => ({
      url: url(`/orbs/${state}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
