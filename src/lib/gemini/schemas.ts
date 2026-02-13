import { z } from "zod";
import { Type } from "@google/genai";

const faceColorsSchema = z.object({
  primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Must be a valid hex color"),
  secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  pattern: z.enum(["solid", "striped_h", "striped_v", "checkered", "gradient_v", "gradient_h"]).optional(),
});

const bodyPartDescriptionSchema = z.object({
  top: faceColorsSchema,
  bottom: faceColorsSchema,
  front: faceColorsSchema,
  back: faceColorsSchema,
  left: faceColorsSchema,
  right: faceColorsSchema,
});

const headDetailsSchema = z.object({
  hair_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  hair_style: z.enum(["short", "medium", "long", "bald", "mohawk", "ponytail"]),
  eye_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  skin_tone: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  has_beard: z.boolean(),
  beard_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  mouth_style: z.enum(["smile", "neutral", "open"]),
});

const overlayPartSchema = z.object({
  top: faceColorsSchema.optional(),
  bottom: faceColorsSchema.optional(),
  front: faceColorsSchema.optional(),
  back: faceColorsSchema.optional(),
  left: faceColorsSchema.optional(),
  right: faceColorsSchema.optional(),
}).optional();

export const skinDescriptionSchema = z.object({
  model_type: z.enum(["steve", "alex"]),
  style: z.enum(["pixel-art", "cartoon", "realistic"]),
  head_details: headDetailsSchema,
  base: z.object({
    head: bodyPartDescriptionSchema,
    body: bodyPartDescriptionSchema,
    right_arm: bodyPartDescriptionSchema,
    left_arm: bodyPartDescriptionSchema,
    right_leg: bodyPartDescriptionSchema,
    left_leg: bodyPartDescriptionSchema,
  }),
  overlay: z.object({
    head: overlayPartSchema,
    body: overlayPartSchema,
    right_arm: overlayPartSchema,
    left_arm: overlayPartSchema,
    right_leg: overlayPartSchema,
    left_leg: overlayPartSchema,
  }).optional(),
});

const modificationSchema = z.object({
  type: z.enum(["recolor", "change_pattern", "change_style", "change_hair", "add_accessory", "remove_accessory", "full_redesign"]),
  target: z.string().optional(),
  description: z.string(),
  changes: z.record(z.string(), z.unknown()),
});

export const chatResponseSchema = z.object({
  message: z.string(),
  modification: modificationSchema.optional(),
  updated_skin: skinDescriptionSchema.optional(),
});

/* ─── Gemini responseSchema (uses @google/genai Type enum) ─── */

const faceColorsGeminiSchema = {
  type: Type.OBJECT,
  properties: {
    primary: { type: Type.STRING },
    secondary: { type: Type.STRING },
    pattern: { type: Type.STRING, enum: ["solid", "striped_h", "striped_v", "checkered", "gradient_v", "gradient_h"] },
  },
  required: ["primary"],
};

const bodyPartGeminiSchema = {
  type: Type.OBJECT,
  properties: {
    top: faceColorsGeminiSchema,
    bottom: faceColorsGeminiSchema,
    front: faceColorsGeminiSchema,
    back: faceColorsGeminiSchema,
    left: faceColorsGeminiSchema,
    right: faceColorsGeminiSchema,
  },
  required: ["top", "bottom", "front", "back", "left", "right"],
};

export const skinDescriptionJsonSchema = {
  type: Type.OBJECT,
  properties: {
    model_type: { type: Type.STRING, enum: ["steve", "alex"] },
    style: { type: Type.STRING, enum: ["pixel-art", "cartoon", "realistic"] },
    head_details: {
      type: Type.OBJECT,
      properties: {
        hair_color: { type: Type.STRING },
        hair_style: { type: Type.STRING, enum: ["short", "medium", "long", "bald", "mohawk", "ponytail"] },
        eye_color: { type: Type.STRING },
        skin_tone: { type: Type.STRING },
        has_beard: { type: Type.BOOLEAN },
        beard_color: { type: Type.STRING },
        mouth_style: { type: Type.STRING, enum: ["smile", "neutral", "open"] },
      },
      required: ["hair_color", "hair_style", "eye_color", "skin_tone", "has_beard", "mouth_style"],
    },
    base: {
      type: Type.OBJECT,
      properties: {
        head: bodyPartGeminiSchema,
        body: bodyPartGeminiSchema,
        right_arm: bodyPartGeminiSchema,
        left_arm: bodyPartGeminiSchema,
        right_leg: bodyPartGeminiSchema,
        left_leg: bodyPartGeminiSchema,
      },
      required: ["head", "body", "right_arm", "left_arm", "right_leg", "left_leg"],
    },
  },
  required: ["model_type", "style", "head_details", "base"],
};

export const chatResponseJsonSchema = {
  type: Type.OBJECT,
  properties: {
    message: { type: Type.STRING },
    modification: {
      type: Type.OBJECT,
      properties: {
        type: { type: Type.STRING, enum: ["recolor", "change_pattern", "change_style", "change_hair", "add_accessory", "remove_accessory", "full_redesign"] },
        target: { type: Type.STRING },
        description: { type: Type.STRING },
        changes: { type: Type.OBJECT },
      },
      required: ["type", "description", "changes"],
    },
  },
  required: ["message"],
};

export type SkinDescriptionInput = z.infer<typeof skinDescriptionSchema>;
export type ChatResponseInput = z.infer<typeof chatResponseSchema>;
