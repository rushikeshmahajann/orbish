import { shareImage } from "@/lib/share-image";
import { SITE } from "@/lib/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ title: SITE.name, subtitle: "What your agent should look like while it thinks" });
}
