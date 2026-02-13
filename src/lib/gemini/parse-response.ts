import { skinDescriptionSchema, chatResponseSchema } from "./schemas";
import type { SkinDescription } from "@/types/skin";

/**
 * Normalizes common AI response mistakes before validation.
 * Handles cases where the model returns body parts at root level instead of inside "base",
 * or uses slightly wrong enum values.
 */
function normalizeSkinResponse(data: Record<string, unknown>): Record<string, unknown> {
  const normalized = { ...data };

  // Fix: AI sometimes puts body parts at root level instead of inside "base"
  if (!normalized.base && normalized.head && normalized.body) {
    const bodyParts = ["head", "body", "right_arm", "left_arm", "right_leg", "left_leg"];
    const base: Record<string, unknown> = {};
    for (const part of bodyParts) {
      if (normalized[part]) {
        base[part] = normalized[part];
        delete normalized[part];
      }
    }
    normalized.base = base;
  }

  // Fix: normalize style values (pixel_art -> pixel-art, pixelart -> pixel-art)
  if (typeof normalized.style === "string") {
    const styleMap: Record<string, string> = {
      "pixel_art": "pixel-art",
      "pixelart": "pixel-art",
      "pixel art": "pixel-art",
    };
    normalized.style = styleMap[normalized.style.toLowerCase()] || normalized.style;
  }

  // Fix: normalize hair_style and mouth_style in head_details
  if (normalized.head_details && typeof normalized.head_details === "object") {
    const hd = { ...(normalized.head_details as Record<string, unknown>) };

    // Normalize hair_style
    if (typeof hd.hair_style === "string") {
      const hairMap: Record<string, string> = {
        "buzz": "short", "crew": "short", "crew_cut": "short",
        "mid": "medium", "shoulder": "medium",
        "flowing": "long", "waist": "long",
        "none": "bald", "shaved": "bald",
        "hawk": "mohawk", "faux_hawk": "mohawk",
        "pony": "ponytail", "tied": "ponytail",
      };
      hd.hair_style = hairMap[hd.hair_style.toLowerCase()] || hd.hair_style;
    }

    // Normalize mouth_style
    if (typeof hd.mouth_style === "string") {
      const mouthMap: Record<string, string> = {
        "closed": "neutral", "flat": "neutral", "straight": "neutral",
        "grin": "smile", "happy": "smile", "smiling": "smile",
        "surprised": "open", "o": "open",
      };
      hd.mouth_style = mouthMap[hd.mouth_style.toLowerCase()] || hd.mouth_style;
    }

    normalized.head_details = hd;
  }

  return normalized;
}

export function parseSkinDescriptionResponse(raw: unknown): SkinDescription {
  const data = typeof raw === "string" ? JSON.parse(raw) : raw;

  // Normalize common AI mistakes before validation
  const normalized = typeof data === "object" && data !== null
    ? normalizeSkinResponse(data as Record<string, unknown>)
    : data;

  const result = skinDescriptionSchema.safeParse(normalized);

  if (!result.success) {
    console.error("Validation errors:", result.error.issues);
    console.error("Received data keys:", typeof normalized === "object" && normalized !== null ? Object.keys(normalized) : "not an object");
    throw new Error(`Invalid skin description: ${result.error.issues.map(i => i.message).join(", ")}`);
  }

  return result.data as SkinDescription;
}

export function parseChatResponse(raw: unknown) {
  const data = typeof raw === "string" ? JSON.parse(raw) : raw;
  const result = chatResponseSchema.safeParse(data);

  if (!result.success) {
    console.error("Chat response validation errors:", result.error.issues);
    if (typeof data === "object" && data !== null && "message" in data) {
      return { message: String((data as { message: unknown }).message) };
    }
    throw new Error(`Invalid chat response: ${result.error.issues.map(i => i.message).join(", ")}`);
  }

  return result.data;
}
