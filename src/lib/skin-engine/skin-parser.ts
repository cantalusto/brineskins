import { getBaseUVMap, getOverlayUVMap, FACE_NAMES, BODY_PART_NAMES, type UVRegion } from "./constants";
import { getPixel } from "./pixel-utils";
import { rgbaToHex } from "./color-utils";
import type { BodyPartDescription, FaceColors, SkinDescription, ModelType } from "@/types/skin";

/**
 * Parse a 64x64 ImageData skin into structured data
 * Extracts dominant color per face region
 */
export function parseSkin(imageData: ImageData, modelType: ModelType = "steve"): Partial<SkinDescription> {
  const baseUV = getBaseUVMap(modelType);
  const overlayUV = getOverlayUVMap(modelType);

  const base: Record<string, BodyPartDescription> = {};

  for (const partName of BODY_PART_NAMES) {
    const partUV = baseUV[partName];
    const partDesc: Record<string, FaceColors> = {};
    for (const face of FACE_NAMES) {
      partDesc[face] = extractFaceColors(imageData, partUV[face]);
    }
    base[partName] = partDesc as unknown as BodyPartDescription;
  }

  // Check if overlay has any non-transparent pixels
  const overlay: Record<string, Partial<BodyPartDescription>> = {};
  let hasOverlay = false;

  for (const partName of BODY_PART_NAMES) {
    const partUV = overlayUV[partName];
    const partOverlay: Record<string, FaceColors> = {};
    let partHasOverlay = false;

    for (const face of FACE_NAMES) {
      const region = partUV[face];
      if (regionHasContent(imageData, region)) {
        partOverlay[face] = extractFaceColors(imageData, region);
        partHasOverlay = true;
      }
    }

    if (partHasOverlay) {
      overlay[partName] = partOverlay as Partial<BodyPartDescription>;
      hasOverlay = true;
    }
  }

  return {
    model_type: modelType,
    style: "pixel-art",
    base: base as SkinDescription["base"],
    ...(hasOverlay ? { overlay } : {}),
  };
}

/**
 * Extract the dominant color from a face region
 */
function extractFaceColors(imageData: ImageData, region: UVRegion): FaceColors {
  const [rx, ry, rw, rh] = region;
  const colorCounts = new Map<string, number>();

  for (let dy = 0; dy < rh; dy++) {
    for (let dx = 0; dx < rw; dx++) {
      const [r, g, b, a] = getPixel(imageData, rx + dx, ry + dy);
      if (a === 0) continue;
      const hex = rgbaToHex(r, g, b);
      colorCounts.set(hex, (colorCounts.get(hex) || 0) + 1);
    }
  }

  if (colorCounts.size === 0) {
    return { primary: "#000000" };
  }

  // Sort by frequency
  const sorted = Array.from(colorCounts.entries()).sort((a, b) => b[1] - a[1]);
  const primary = sorted[0][0];
  const secondary = sorted.length > 1 ? sorted[1][0] : undefined;

  return secondary ? { primary, secondary } : { primary };
}

/**
 * Check if a region has any non-transparent pixels
 */
function regionHasContent(imageData: ImageData, region: UVRegion): boolean {
  const [rx, ry, rw, rh] = region;
  for (let dy = 0; dy < rh; dy++) {
    for (let dx = 0; dx < rw; dx++) {
      const [, , , a] = getPixel(imageData, rx + dx, ry + dy);
      if (a > 0) return true;
    }
  }
  return false;
}
