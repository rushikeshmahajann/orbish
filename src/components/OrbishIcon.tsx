import { Shdr31 } from "@/components/ui/shdr-31";
import { cn } from "@/lib/utils";

/**
 * The orbish brand mark: Orbkit's SHDR-31 shader orb (a raymarched shell lit by
 * godrays), on its own with no tile behind it. `size` is the orb's width and
 * height in CSS pixels.
 *
 * SHDR-31's shader is by XorDev: non-commercial use only, with attribution (see
 * the notice in components/ui/shdr-31.tsx).
 */
export function OrbishIcon({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label="orbish"
      className={cn("inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <Shdr31 size={size} />
    </span>
  );
}
