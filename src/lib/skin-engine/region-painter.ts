import { type UVRegion, type BodyPartUV } from "./constants";
import { hexToRgba, type RGBA } from "./color-utils";
import { setPixel, getPixel } from "./pixel-utils";
import type { FaceColors, FaceName } from "@/types/skin";

/**
 * Fill an entire UV region with a solid color
 */
export function fillRegion(
  imageData: ImageData,
  region: UVRegion,
  color: RGBA
): void {
  const [rx, ry, rw, rh] = region;
  for (let y = ry; y < ry + rh; y++) {
    for (let x = rx; x < rx + rw; x++) {
      setPixel(imageData, x, y, color.r, color.g, color.b, color.a);
    }
  }
}

/**
 * Fill a face region with pattern support
 */
export function paintFace(
  imageData: ImageData,
  region: UVRegion,
  faceColors: FaceColors
): void {
  const { primary, secondary, pattern = "solid" } = faceColors;
  const primaryRgba = hexToRgba(primary);
  const secondaryRgba = secondary ? hexToRgba(secondary) : primaryRgba;
  const [rx, ry, rw, rh] = region;

  for (let dy = 0; dy < rh; dy++) {
    for (let dx = 0; dx < rw; dx++) {
      let color: RGBA;

      switch (pattern) {
        case "striped_h":
          color = dy % 2 === 0 ? primaryRgba : secondaryRgba;
          break;
        case "striped_v":
          color = dx % 2 === 0 ? primaryRgba : secondaryRgba;
          break;
        case "checkered":
          color = (dx + dy) % 2 === 0 ? primaryRgba : secondaryRgba;
          break;
        case "gradient_v": {
          const t = dy / Math.max(1, rh - 1);
          color = {
            r: Math.round(primaryRgba.r + (secondaryRgba.r - primaryRgba.r) * t),
            g: Math.round(primaryRgba.g + (secondaryRgba.g - primaryRgba.g) * t),
            b: Math.round(primaryRgba.b + (secondaryRgba.b - primaryRgba.b) * t),
            a: 255,
          };
          break;
        }
        case "gradient_h": {
          const t = dx / Math.max(1, rw - 1);
          color = {
            r: Math.round(primaryRgba.r + (secondaryRgba.r - primaryRgba.r) * t),
            g: Math.round(primaryRgba.g + (secondaryRgba.g - primaryRgba.g) * t),
            b: Math.round(primaryRgba.b + (secondaryRgba.b - primaryRgba.b) * t),
            a: 255,
          };
          break;
        }
        default:
          color = primaryRgba;
      }

      setPixel(imageData, rx + dx, ry + dy, color.r, color.g, color.b, color.a);
    }
  }
}

/**
 * Apply shading to a body part: darken left/right faces, lighten top
 */
export function applyShadingToBodyPart(
  imageData: ImageData,
  partUV: BodyPartUV,
  shadingAmount: number = 0.12
): void {
  // Lighten top face
  applyBrightnessToRegion(imageData, partUV.top, shadingAmount);
  // Darken bottom face
  applyBrightnessToRegion(imageData, partUV.bottom, -shadingAmount);
  // Slightly darken left
  applyBrightnessToRegion(imageData, partUV.left, -shadingAmount * 0.6);
  // Slightly darken right
  applyBrightnessToRegion(imageData, partUV.right, -shadingAmount * 0.6);
  // Darken back
  applyBrightnessToRegion(imageData, partUV.back, -shadingAmount * 0.8);
}

function applyBrightnessToRegion(
  imageData: ImageData,
  region: UVRegion,
  amount: number
): void {
  const [rx, ry, rw, rh] = region;
  for (let y = ry; y < ry + rh; y++) {
    for (let x = rx; x < rx + rw; x++) {
      const [r, g, b, a] = getPixel(imageData, x, y);
      if (a === 0) continue;
      if (amount > 0) {
        setPixel(
          imageData, x, y,
          Math.min(255, Math.round(r + (255 - r) * amount)),
          Math.min(255, Math.round(g + (255 - g) * amount)),
          Math.min(255, Math.round(b + (255 - b) * amount)),
          a
        );
      } else {
        const factor = 1 + amount;
        setPixel(
          imageData, x, y,
          Math.round(r * factor),
          Math.round(g * factor),
          Math.round(b * factor),
          a
        );
      }
    }
  }
}

/**
 * Read all pixel data from a face region
 */
export function readFace(
  imageData: ImageData,
  region: UVRegion
): RGBA[][] {
  const [rx, ry, rw, rh] = region;
  const result: RGBA[][] = [];
  for (let dy = 0; dy < rh; dy++) {
    const row: RGBA[] = [];
    for (let dx = 0; dx < rw; dx++) {
      const [r, g, b, a] = getPixel(imageData, rx + dx, ry + dy);
      row.push({ r, g, b, a });
    }
    result.push(row);
  }
  return result;
}

/**
 * Paint all 6 faces of a body part
 */
export function paintBodyPart(
  imageData: ImageData,
  partUV: BodyPartUV,
  partDesc: Record<FaceName, FaceColors>
): void {
  const faces: FaceName[] = ["top", "bottom", "front", "back", "left", "right"];
  for (const face of faces) {
    if (partDesc[face]) {
      paintFace(imageData, partUV[face], partDesc[face]);
    }
  }
}
