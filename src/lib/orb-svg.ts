import { ORB_STATES, customizeOrb, resolveOrb, type OrbState } from "@/lib/orbs/config";

/**
 * One still frame of an orb as a standalone SVG: the same dots the canvas
 * engine paints, in the same back-to-front order and dark-theme shading
 * (see depthPaint in lib/orbs/core.ts), so share images and app icons are
 * real orbs rather than drawings of them.
 *
 * `time` defaults to 0.6, the frame ThinkingOrb holds under reduced motion.
 * `gain` brightens every dot (1 = as the site paints them) and `dotScale`
 * fattens them; tiny icons need both to read against a dark tab strip.
 */
export function orbSvg(state: OrbState, size: number, options: OrbSvgOptions = {}): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${orbCircles(state, size, options)}</svg>`;
}

type OrbSvgOptions = { time?: number; gain?: number; dotScale?: number };

/** The bare <circle> elements of one orb frame, for composing several orbs into one SVG. */
export function orbCircles(state: OrbState, size: number, { time = 0.6, gain = 1, dotScale = 1 }: OrbSvgOptions = {}): string {
  const { def, opts } = customizeOrb(resolveOrb(ORB_STATES[state].mode, size), { dotScale });
  const rMin = opts.rMin ?? 0.3;
  const dots = def.dots(size, time, opts).sort((p, q) => p.z - q.z);
  let body = "";
  for (const pt of dots) {
    const alpha = pt.a ?? 1;
    if (alpha < 0.02) continue;
    const shade = Math.min(255, Math.round((1 - Math.min(1, Math.max(0, pt.white))) * 255 * gain));
    const r = Math.max(rMin, pt.r);
    body += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${r.toFixed(2)}" fill="rgb(${shade},${shade},${shade})"${alpha < 1 ? ` fill-opacity="${alpha.toFixed(2)}"` : ""}/>`;
  }
  return body;
}

/** An SVG string as a data URI, for an <img> inside next/og's ImageResponse. */
export const svgDataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
