import type { Metadata } from "next";
import { ORB_STATES } from "@/lib/orbs/config";
import { registryOrigin } from "@/lib/registry";
import { REPO, SOCIALS } from "@/lib/socials";

const TOTAL = Object.keys(ORB_STATES).length;

/** Site-wide identity, shared by the root metadata, the share images, the manifest and the JSON-LD. */
export const SITE = {
  name: "orbish",
  /** The default <title>, and the headline of the share image. */
  title: "orbish — what your agent should look like while it thinks",
  tagline: `${TOTAL} thinking-state orbs for React`,
  description: `${TOTAL} thinking-state loaders for React: dotted 3D orbs drawn on one canvas engine, one per state your agent can be in. Install with the shadcn CLI — the code is yours.`,
  /** Absolute origin; the same one the registry bakes into its install commands. */
  url: registryOrigin(),
  /** The page background, --bg in globals.css (oklch(0.145 0 0)) as hex for places that need it. */
  background: "#0a0a0a",
  author: { name: "Rushikesh Mahajan", url: "https://rushikeshmahajan.com" },
  /** "@rushy_0", derived from the X link so the handle lives in one place. */
  twitter: `@${new URL(SOCIALS.x.href).pathname.replace(/^\//, "")}`,
  repo: REPO.href,
  keywords: [
    "react",
    "loader",
    "loading indicator",
    "spinner",
    "thinking indicator",
    "ai agent",
    "agent ui",
    "llm",
    "orb",
    "canvas",
    "animation",
    "shadcn",
    "shadcn registry",
    "nextjs",
    "typescript",
  ],
} as const;

/**
 * Metadata for one page: its title and description, plus the canonical URL
 * and the Open Graph / Twitter text to match.
 *
 * Needed because Next merges metadata shallowly: a page that sets only `title`
 * would still share the root's openGraph and twitter objects, so every link
 * would unfurl as the home page. Setting openGraph here in turn drops the
 * file-based share image, so it is named explicitly: `imageBase` is the route
 * whose opengraph-image.tsx / twitter-image.tsx to use, the root's by default.
 */
export function pageMetadata({
  title,
  description,
  path,
  imageBase = "",
}: {
  title: string;
  description: string;
  path: string;
  imageBase?: string;
}): Metadata {
  const full = `${title} · ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: path,
      title: full,
      description,
      images: [{ url: `${imageBase}/opengraph-image`, width: 1200, height: 630, alt: full, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      creator: SITE.twitter,
      title: full,
      description,
      images: [{ url: `${imageBase}/twitter-image`, width: 1200, height: 630, alt: full }],
    },
  };
}
