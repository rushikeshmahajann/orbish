import { orbIcon } from "@/lib/orb-icon";

// /icon/32 is the favicon; /icon/192 and /icon/512 are the web manifest's icons.
const SIZES = [32, 192, 512] as const;

export function generateImageMetadata() {
  return SIZES.map((px) => ({ id: String(px), contentType: "image/png", size: { width: px, height: px } }));
}

export default async function Icon({ id }: { id: Promise<string> }) {
  const px = Number(await id);
  return orbIcon(px, { round: px === 32 });
}
