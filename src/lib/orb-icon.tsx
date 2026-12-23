import { ImageResponse } from "next/og";
import { orbSvg, svgDataUri } from "@/lib/orb-svg";
import { SITE } from "@/lib/site";

/**
 * An app icon: the searching orb (the one on the share card) on the site's
 * --bg. `round` gives the favicon a circle, so it reads as an orb in a tab
 * strip; the home-screen sizes are full-bleed squares because iOS and Android
 * apply their own mask.
 *
 * The orb is drawn at the icon's real pixel size, so small icons get the
 * engine's small-size tuning (fewer, fatter dots) instead of a shrunk-down
 * large orb that would blur into grey. The dots are also brightened, most of
 * all at favicon size, where the site's grey ink would vanish.
 */
export function orbIcon(px: number, { round = false }: { round?: boolean } = {}) {
  const orb = Math.round(px * (round ? 1 : 0.86));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: SITE.background,
          borderRadius: round ? "50%" : 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img>, not next/image. */}
        <img alt="" src={svgDataUri(orbSvg("searching", orb, { gain: px <= 32 ? 1.7 : 1.35, dotScale: px <= 32 ? 1.3 : 1.1 }))} width={orb} height={orb} />
      </div>
    ),
    { width: px, height: px },
  );
}
