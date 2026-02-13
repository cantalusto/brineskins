import { getPixel } from "@/lib/skin-engine/pixel-utils";
import { rgbaToHex } from "@/lib/skin-engine/color-utils";

export function eyedropperPick(
  imageData: ImageData,
  x: number,
  y: number
): string {
  const [r, g, b, a] = getPixel(imageData, x, y);
  if (a === 0) return "#000000";
  return rgbaToHex(r, g, b);
}
