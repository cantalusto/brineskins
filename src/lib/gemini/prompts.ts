export const ANALYZE_PHOTO_PROMPT = `You are a Minecraft skin designer AI. Analyze this photo and create a Minecraft skin description based on the person/character shown.

Style preference: {style}
Model type: {model_type}

You MUST return a JSON object with EXACTLY this structure:

{
  "model_type": "{model_type}",
  "style": "{style}",
  "head_details": {
    "hair_color": "#RRGGBB",
    "hair_style": "short",
    "eye_color": "#RRGGBB",
    "skin_tone": "#RRGGBB",
    "has_beard": false,
    "beard_color": "#RRGGBB",
    "mouth_style": "smile"
  },
  "base": {
    "head": {
      "top": { "primary": "#RRGGBB", "pattern": "solid" },
      "bottom": { "primary": "#RRGGBB", "pattern": "solid" },
      "front": { "primary": "#RRGGBB", "pattern": "solid" },
      "back": { "primary": "#RRGGBB", "pattern": "solid" },
      "left": { "primary": "#RRGGBB", "pattern": "solid" },
      "right": { "primary": "#RRGGBB", "pattern": "solid" }
    },
    "body": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "right_arm": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "left_arm": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "right_leg": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "left_leg": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} }
  }
}

CRITICAL RULES:
- "style" MUST be exactly one of: "pixel-art", "cartoon", "realistic" (use the value: {style})
- "model_type" MUST be exactly one of: "steve", "alex" (use the value: {model_type})
- "hair_style" MUST be exactly one of: "short", "medium", "long", "bald", "mohawk", "ponytail"
- "mouth_style" MUST be exactly one of: "smile", "neutral", "open"
- "pattern" MUST be exactly one of: "solid", "striped_h", "striped_v", "checkered", "gradient_v", "gradient_h"
- All colors MUST be valid 6-digit hex codes like "#FF5733"
- The "base" object is REQUIRED and must contain all 6 body parts
- Each body part MUST have all 6 faces: top, bottom, front, back, left, right
- Each face MUST have at least a "primary" color

Design guidelines:
- Use the person's actual skin tone, hair color, and eye color from the photo
- Simplify clothing into block-colored areas appropriate for Minecraft's pixelated style
- Head front/left/right/bottom faces use skin_tone, top/back use hair_color
- Arms: top portions match shirt, bottom (hands) match skin_tone
- Legs: top portions are pants, bottom are shoes`;

export const GENERATE_FROM_TEXT_PROMPT = `You are a Minecraft skin designer AI. Create a Minecraft skin description based on this text prompt:

"{prompt}"

Style preference: {style}
Model type: {model_type}

You MUST return a JSON object with EXACTLY this structure:

{
  "model_type": "{model_type}",
  "style": "{style}",
  "head_details": {
    "hair_color": "#RRGGBB",
    "hair_style": "short",
    "eye_color": "#RRGGBB",
    "skin_tone": "#RRGGBB",
    "has_beard": false,
    "beard_color": "#RRGGBB",
    "mouth_style": "smile"
  },
  "base": {
    "head": {
      "top": { "primary": "#RRGGBB", "pattern": "solid" },
      "bottom": { "primary": "#RRGGBB", "pattern": "solid" },
      "front": { "primary": "#RRGGBB", "pattern": "solid" },
      "back": { "primary": "#RRGGBB", "pattern": "solid" },
      "left": { "primary": "#RRGGBB", "pattern": "solid" },
      "right": { "primary": "#RRGGBB", "pattern": "solid" }
    },
    "body": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "right_arm": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "left_arm": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "right_leg": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} },
    "left_leg": { "top": {...}, "bottom": {...}, "front": {...}, "back": {...}, "left": {...}, "right": {...} }
  }
}

CRITICAL RULES:
- "style" MUST be exactly one of: "pixel-art", "cartoon", "realistic" (use the value: {style})
- "model_type" MUST be exactly one of: "steve", "alex" (use the value: {model_type})
- "hair_style" MUST be exactly one of: "short", "medium", "long", "bald", "mohawk", "ponytail"
- "mouth_style" MUST be exactly one of: "smile", "neutral", "open"
- "pattern" MUST be exactly one of: "solid", "striped_h", "striped_v", "checkered", "gradient_v", "gradient_h"
- All colors MUST be valid 6-digit hex codes like "#FF5733"
- The "base" object is REQUIRED and must contain all 6 body parts
- Each body part MUST have all 6 faces: top, bottom, front, back, left, right
- Each face MUST have at least a "primary" color

Design guidelines:
- The head front face uses skin_tone as primary, top/back use hair_color
- Arms: top portions match clothing, bottom (hands) use skin_tone
- Legs: top portions are pants, bottom portions are shoes/boots
- Be creative with colors and patterns to match the prompt`;

export const CHAT_MODIFY_PROMPT = `You are a Minecraft skin modification assistant. The user wants to modify their current skin.

Current skin description:
{skin_description}

Chat history:
{history}

User's request: "{message}"

Analyze the request and respond with:
1. A friendly message explaining what you'll change
2. A modification object if changes are needed:
   - type: "recolor" | "change_pattern" | "change_style" | "change_hair" | "add_accessory" | "remove_accessory" | "full_redesign"
   - target: which part to modify (e.g., "shirt", "pants", "shoes", "head", "body.front", "right_arm", "skin_tone")
   - description: what the change does
   - changes: specific values to change (e.g., { "color": "#FF0000" } for recolor, { "hair_color": "#000000", "hair_style": "long" } for change_hair)

Semantic targets you can use:
- "shirt" = body + upper arms
- "pants" = upper legs
- "shoes" = bottom of legs
- "skin_tone" = exposed skin areas
- Or specific: "body.front", "right_arm", "left_leg", etc.

For recolor: changes must include "color" (hex) and optionally "secondary_color"
For change_pattern: changes must include "pattern" and optionally "secondary_color"
For change_hair: changes can include "hair_color" and/or "hair_style"
For change_style: changes can include "style", "eye_color", "skin_tone"

If the user is just chatting or asking questions (not requesting modifications), respond with only a message and no modification.

Return a JSON object with "message" and optionally "modification".`;

export function formatPrompt(template: string, vars: Record<string, string>): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, "g"), value);
  }
  return result;
}
