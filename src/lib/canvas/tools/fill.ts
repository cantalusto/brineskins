import { getPixel, setPixel } from "@/lib/skin-engine/pixel-utils";
import { hexToRgba } from "@/lib/skin-engine/color-utils";

export function floodFill(
  imageData: ImageData,
  startX: number,
  startY: number,
  fillColor: string
): void {
  const { r: fr, g: fg, b: fb, a: fa } = hexToRgba(fillColor);
  const [tr, tg, tb, ta] = getPixel(imageData, startX, startY);

  if (tr === fr && tg === fg && tb === fb && ta === fa) return;

  const width = imageData.width;
  const height = imageData.height;
  const queue: [number, number][] = [[startX, startY]];
  const visited = new Set<number>();

  const key = (x: number, y: number) => y * width + x;

  while (queue.length > 0) {
    const [x, y] = queue.shift()!;
    const k = key(x, y);

    if (visited.has(k)) continue;
    if (x < 0 || x >= width || y < 0 || y >= height) continue;

    const [cr, cg, cb, ca] = getPixel(imageData, x, y);
    if (cr !== tr || cg !== tg || cb !== tb || ca !== ta) continue;

    visited.add(k);
    setPixel(imageData, x, y, fr, fg, fb, fa);

    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
}
