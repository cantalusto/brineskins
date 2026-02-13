import { setPixel } from "@/lib/skin-engine/pixel-utils";

export function eraserDraw(imageData: ImageData, x: number, y: number): void {
  setPixel(imageData, x, y, 0, 0, 0, 0);
}

export function eraserLine(
  imageData: ImageData,
  x0: number,
  y0: number,
  x1: number,
  y1: number
): void {
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;

  let cx = x0;
  let cy = y0;

  while (true) {
    setPixel(imageData, cx, cy, 0, 0, 0, 0);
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
