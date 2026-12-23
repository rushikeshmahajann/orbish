import { ORB_STATES, type OrbState } from "@/lib/orbs/config";
import { orbTitle } from "@/lib/orb-docs";
import { shareImage } from "@/lib/share-image";
import { SITE } from "@/lib/site";

// Each orb's link preview shows that orb, frozen on the reduced-motion frame.
export const alt = "A thinking-state orb from orbish";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Only the prerendered orbs exist; any other name is a 404, as on the page.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ORB_STATES).map((state) => ({ state }));
}

export default async function Image({ params }: { params: Promise<{ state: string }> }) {
  const { state } = (await params) as { state: OrbState };
  return shareImage({ title: orbTitle(state), subtitle: SITE.name, state });
}
