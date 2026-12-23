import { ImageResponse } from "next/og";
import { ORB_STATES, type OrbState } from "@/lib/orbs/config";
import { orbCircles, orbSvg, svgDataUri } from "@/lib/orb-svg";
import { SITE } from "@/lib/site";

/** Open Graph's recommended size; X's summary_large_image uses the same 1.91:1. */
export const SHARE_SIZE = { width: 1200, height: 630 };

/*
  The backdrop: every orb in the library, tiled edge to edge. 11 × 6 cells of
  112px overfill the card a little on every side, so the grid bleeds off the
  edges instead of stopping short of them; the two spare cells repeat the first
  orbs. Drawn once as a single SVG and reused by every card.
*/
const CELL = 112;
const ORB = 92;
const COLS = 11;
const ROWS = 6;

let backdrop: string | undefined;
function orbBackdrop(): string {
  if (backdrop) return backdrop;
  const states = Object.keys(ORB_STATES) as OrbState[];
  const x0 = (SHARE_SIZE.width - COLS * CELL) / 2 + (CELL - ORB) / 2;
  const y0 = (SHARE_SIZE.height - ROWS * CELL) / 2 + (CELL - ORB) / 2;
  let body = "";
  for (let i = 0; i < COLS * ROWS; i++) {
    const x = x0 + (i % COLS) * CELL;
    const y = y0 + Math.floor(i / COLS) * CELL;
    body += `<g transform="translate(${x} ${y})">${orbCircles(states[i % states.length], ORB)}</g>`;
  }
  backdrop = svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${SHARE_SIZE.width}" height="${SHARE_SIZE.height}" viewBox="0 0 ${SHARE_SIZE.width} ${SHARE_SIZE.height}">${body}</svg>`,
  );
  return backdrop;
}

/**
 * The link-preview card: a centred, minimal title over the whole orb library,
 * which fades out toward the middle so the text sits on near-plain --bg.
 *
 * With `state`, that orb is shown full strength above the title (the orb
 * pages' cards); without, the title stands alone (home and docs).
 *
 * Text is set in Geist, next/og's built-in face and the site's sans, so no font
 * files ship with the route.
 */
export function shareImage({ title, subtitle, state }: { title: string; subtitle: string; state?: OrbState }) {
  const feature = 200;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
          background: SITE.background,
          color: "white",
          fontFamily: "Geist",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img>, not next/image. */}
        <img alt="" src={orbBackdrop()} width={SHARE_SIZE.width} height={SHARE_SIZE.height} style={{ position: "absolute", top: 0, left: 0, opacity: 0.55 }} />
        {/* Clears the middle for the text; the grid stays visible at the edges. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `radial-gradient(ellipse 42% 52% at 50% 50%, ${SITE.background} 40%, rgba(10,10,10,0.6) 75%, rgba(10,10,10,0) 100%)`,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          {state ? (
            // eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img>, not next/image.
            <img alt="" src={svgDataUri(orbSvg(state, feature, { gain: 1.15 }))} width={feature} height={feature} style={{ marginBottom: 20 }} />
          ) : null}
          <div style={{ display: "flex", fontSize: state ? 76 : 124, lineHeight: 1, letterSpacing: state ? -2.5 : -5 }}>{title}</div>
          <div style={{ display: "flex", marginTop: state ? 18 : 24, fontSize: 30, color: "rgba(255,255,255,0.5)" }}>{subtitle}</div>
        </div>
      </div>
    ),
    { ...SHARE_SIZE },
  );
}
