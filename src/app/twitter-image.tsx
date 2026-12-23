// The same card as opengraph-image.tsx. X reads twitter:image first, so it is
// declared explicitly rather than left to the og:image fallback.
import { shareImage } from "@/lib/share-image";
import { SITE } from "@/lib/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ title: SITE.name, subtitle: "What your agent should look like while it thinks" });
}
