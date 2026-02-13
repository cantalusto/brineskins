import { getBaseUVMap, getOverlayUVMap, FACE_NAMES, type BodyPartUV } from "./constants";
import { hexToRgba, darken } from "./color-utils";
import { createBlankSkin, setPixel } from "./pixel-utils";
import { paintFace, paintBodyPart, applyShadingToBodyPart } from "./region-painter";
import type { SkinDescription, FaceColors, BodyPartName } from "@/types/skin";

/**
 * Build a 64x64 Minecraft skin ImageData from a SkinDescription
 * This runs entirely on the client side using Canvas API
 */
export function buildSkin(description: SkinDescription): ImageData {
  const imageData = createBlankSkin();
  const baseUV = getBaseUVMap(description.model_type);
  const overlayUV = getOverlayUVMap(description.model_type);

  // Step 1: Paint all base layer body parts
  const bodyParts: BodyPartName[] = ["head", "body", "right_arm", "left_arm", "right_leg", "left_leg"];

  for (const partName of bodyParts) {
    const partDesc = description.base[partName];
    const partUV = baseUV[partName];
    paintBodyPart(imageData, partUV, partDesc);
  }

  // Step 2: Apply head details (eyes, mouth, hair) on the head front face
  applyHeadDetails(imageData, description, baseUV.head);

  // Step 3: Apply shading to all base body parts
  for (const partName of bodyParts) {
    applyShadingToBodyPart(imageData, baseUV[partName], 0.12);
  }

  // Step 4: Paint overlay layer if present
  if (description.overlay) {
    for (const partName of bodyParts) {
      const overlayDesc = description.overlay[partName];
      if (overlayDesc) {
        const partUV = overlayUV[partName];
        for (const face of FACE_NAMES) {
          const faceColors = overlayDesc[face];
          if (faceColors) {
            paintFace(imageData, partUV[face], faceColors);
          }
        }
      }
    }
  }

  return imageData;
}

/**
 * Apply head details: hair, eyes, mouth onto the head base faces
 */
function applyHeadDetails(
  imageData: ImageData,
  description: SkinDescription,
  headUV: BodyPartUV
): void {
  const { head_details } = description;
  const skinTone = hexToRgba(head_details.skin_tone);
  const hairColor = hexToRgba(head_details.hair_color);
  const hairShadow = hexToRgba(darken(head_details.hair_color, 0.2));
  const eyeColor = hexToRgba(head_details.eye_color);
  const white = { r: 255, g: 255, b: 255, a: 255 };
  const black = { r: 0, g: 0, b: 0, a: 255 };
  const mouthColor = { r: 180, g: 100, b: 100, a: 255 };

  // Head front face starts at headUV.front [x, y, 8, 8]
  const [fx, fy] = headUV.front;

  // Fill face with skin tone first
  for (let dy = 0; dy < 8; dy++) {
    for (let dx = 0; dx < 8; dx++) {
      setPixel(imageData, fx + dx, fy + dy, skinTone.r, skinTone.g, skinTone.b, skinTone.a);
    }
  }

  // Hair on top of front face (rows 0-1)
  if (head_details.hair_style !== "bald") {
    for (let dx = 0; dx < 8; dx++) {
      setPixel(imageData, fx + dx, fy, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
      // Second row partial for most styles
      if (head_details.hair_style !== "short" || dx === 0 || dx === 7) {
        setPixel(imageData, fx + dx, fy + 1, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
      }
    }
  }

  // Eyes at row 3 (y+3), columns 1-2 and 5-6
  // White of eyes
  setPixel(imageData, fx + 1, fy + 3, white.r, white.g, white.b, white.a);
  setPixel(imageData, fx + 2, fy + 3, eyeColor.r, eyeColor.g, eyeColor.b, eyeColor.a);
  setPixel(imageData, fx + 5, fy + 3, eyeColor.r, eyeColor.g, eyeColor.b, eyeColor.a);
  setPixel(imageData, fx + 6, fy + 3, white.r, white.g, white.b, white.a);

  // Eyebrows at row 2 - slightly darker than hair
  setPixel(imageData, fx + 1, fy + 2, hairShadow.r, hairShadow.g, hairShadow.b, hairShadow.a);
  setPixel(imageData, fx + 2, fy + 2, hairShadow.r, hairShadow.g, hairShadow.b, hairShadow.a);
  setPixel(imageData, fx + 5, fy + 2, hairShadow.r, hairShadow.g, hairShadow.b, hairShadow.a);
  setPixel(imageData, fx + 6, fy + 2, hairShadow.r, hairShadow.g, hairShadow.b, hairShadow.a);

  // Nose at row 4, column 3-4 (subtle darker skin)
  const noseTone = hexToRgba(darken(head_details.skin_tone, 0.08));
  setPixel(imageData, fx + 3, fy + 4, noseTone.r, noseTone.g, noseTone.b, noseTone.a);
  setPixel(imageData, fx + 4, fy + 4, noseTone.r, noseTone.g, noseTone.b, noseTone.a);

  // Mouth at row 5-6
  if (head_details.mouth_style === "smile") {
    setPixel(imageData, fx + 2, fy + 5, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
    setPixel(imageData, fx + 3, fy + 6, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
    setPixel(imageData, fx + 4, fy + 6, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
    setPixel(imageData, fx + 5, fy + 5, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
  } else if (head_details.mouth_style === "open") {
    setPixel(imageData, fx + 3, fy + 5, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
    setPixel(imageData, fx + 4, fy + 5, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
    setPixel(imageData, fx + 3, fy + 6, black.r, black.g, black.b, black.a);
    setPixel(imageData, fx + 4, fy + 6, black.r, black.g, black.b, black.a);
  } else {
    // neutral
    setPixel(imageData, fx + 3, fy + 5, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
    setPixel(imageData, fx + 4, fy + 5, mouthColor.r, mouthColor.g, mouthColor.b, mouthColor.a);
  }

  // Beard if applicable
  if (head_details.has_beard && head_details.beard_color) {
    const beard = hexToRgba(head_details.beard_color);
    // Beard covers rows 5-7, columns 1-6
    for (let dx = 1; dx <= 6; dx++) {
      setPixel(imageData, fx + dx, fy + 6, beard.r, beard.g, beard.b, beard.a);
      setPixel(imageData, fx + dx, fy + 7, beard.r, beard.g, beard.b, beard.a);
    }
  }

  // Head top face - hair
  const [tx, ty] = headUV.top;
  if (head_details.hair_style !== "bald") {
    for (let dy = 0; dy < 8; dy++) {
      for (let dx = 0; dx < 8; dx++) {
        setPixel(imageData, tx + dx, ty + dy, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
      }
    }
  }

  // Head back face - hair
  const [bx, by] = headUV.back;
  if (head_details.hair_style !== "bald") {
    for (let dy = 0; dy < 8; dy++) {
      for (let dx = 0; dx < 8; dx++) {
        const isHair = head_details.hair_style === "long" || dy < 4;
        if (isHair) {
          setPixel(imageData, bx + dx, by + dy, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
        }
      }
    }
  }

  // Head left/right faces - hair on top rows + side burns
  for (const side of ["left", "right"] as const) {
    const [sx, sy] = headUV[side];
    if (head_details.hair_style !== "bald") {
      for (let dx = 0; dx < 8; dx++) {
        setPixel(imageData, sx + dx, sy, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
        setPixel(imageData, sx + dx, sy + 1, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
      }
      // Side burns
      if (head_details.hair_style === "long" || head_details.hair_style === "medium") {
        for (let dy = 2; dy < (head_details.hair_style === "long" ? 8 : 5); dy++) {
          setPixel(imageData, sx, sy + dy, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
          setPixel(imageData, sx + 7, sy + dy, hairColor.r, hairColor.g, hairColor.b, hairColor.a);
        }
      }
    }
  }
}

/**
 * Convert ImageData to a data URL for display/download
 */
export function skinToDataUrl(imageData: ImageData): string {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}

/**
 * Create a default SkinDescription for Steve
 */
export function createDefaultSkinDescription(): SkinDescription {
  const skinTone = "#FFDBAC";
  const shirtColor = "#00AAAA";
  const pantsColor = "#2B2B8B";
  const shoeColor = "#6B6B6B";
  const hairColor = "#4A3728";

  const skinFace: FaceColors = { primary: skinTone };
  const shirtFace: FaceColors = { primary: shirtColor };
  const pantsFace: FaceColors = { primary: pantsColor };
  const shoeFace: FaceColors = { primary: shoeColor };

  return {
    model_type: "steve",
    style: "pixel-art",
    head_details: {
      hair_color: hairColor,
      hair_style: "short",
      eye_color: "#4A6741",
      skin_tone: skinTone,
      has_beard: false,
      mouth_style: "neutral",
    },
    base: {
      head: {
        top: { primary: hairColor },
        bottom: skinFace,
        front: skinFace,
        back: { primary: hairColor },
        left: skinFace,
        right: skinFace,
      },
      body: {
        top: shirtFace,
        bottom: shirtFace,
        front: shirtFace,
        back: shirtFace,
        left: shirtFace,
        right: shirtFace,
      },
      right_arm: {
        top: shirtFace,
        bottom: skinFace,
        front: shirtFace,
        back: shirtFace,
        left: shirtFace,
        right: shirtFace,
      },
      left_arm: {
        top: shirtFace,
        bottom: skinFace,
        front: shirtFace,
        back: shirtFace,
        left: shirtFace,
        right: shirtFace,
      },
      right_leg: {
        top: pantsFace,
        bottom: shoeFace,
        front: pantsFace,
        back: pantsFace,
        left: pantsFace,
        right: pantsFace,
      },
      left_leg: {
        top: pantsFace,
        bottom: shoeFace,
        front: pantsFace,
        back: pantsFace,
        left: pantsFace,
        right: pantsFace,
      },
    },
  };
}
