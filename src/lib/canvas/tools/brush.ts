import { setPixel } from "@/lib/skin-engine/pixel-utils";
import { hexToRgba } from "@/lib/skin-engine/color-utils";

export function brushDraw(
  imageData: ImageData,
  x: number,
  y: number,
  color: string
): void {
  const { r, g, b, a } = hexToRgba(color);
  setPixel(imageData, x, y, r, g, b, a);
}

export function brushLine(
  imageData: ImageData,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  color: string
): void {
  const { r, g, b, a } = hexToRgba(color);

  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;

  let cx = x0;
  let cy = y0;

  while (true) {
    setPixel(imageData, cx, cy, r, g, b, a);
    if (cx === x1 && cy === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      cx += sx;
    }
    if (e2 < dx) {
      err += dx;
      cy += sy;
    }
  }
}
