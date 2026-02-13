import { SKIN_WIDTH, SKIN_HEIGHT } from "./constants";

export function createBlankSkin(): ImageData {
  return new ImageData(SKIN_WIDTH, SKIN_HEIGHT);
}

export function getPixel(imageData: ImageData, x: number, y: number): [number, number, number, number] {
  const index = (y * imageData.width + x) * 4;
  return [
    imageData.data[index],
    imageData.data[index + 1],
    imageData.data[index + 2],
    imageData.data[index + 3],
  ];
}

export function setPixel(
  imageData: ImageData,
  x: number,
  y: number,
  r: number,
  g: number,
  b: number,
  a: number = 255
): void {
  if (x < 0 || x >= imageData.width || y < 0 || y >= imageData.height) return;
  const index = (y * imageData.width + x) * 4;
  imageData.data[index] = r;
  imageData.data[index + 1] = g;
  imageData.data[index + 2] = b;
  imageData.data[index + 3] = a;
}

export function copyPixel(
  src: ImageData,
  srcX: number,
  srcY: number,
  dst: ImageData,
  dstX: number,
  dstY: number
): void {
  const pixel = getPixel(src, srcX, srcY);
  setPixel(dst, dstX, dstY, ...pixel);
}

export function cloneImageData(imageData: ImageData): ImageData {
  const clone = new ImageData(imageData.width, imageData.height);
  clone.data.set(imageData.data);
  return clone;
}

export function compareImageData(a: ImageData, b: ImageData): boolean {
  if (a.width !== b.width || a.height !== b.height) return false;
  for (let i = 0; i < a.data.length; i++) {
    if (a.data[i] !== b.data[i]) return false;
  }
  return true;
}
