import type { SkinDescription, BodyPartName, FaceName, FaceColors } from "@/types/skin";
import type { SkinModification } from "@/types/chat";

/**
 * Apply a modification to a SkinDescription, returning a new one
 */
export function applySkinModification(
  skin: SkinDescription,
  modification: SkinModification
): SkinDescription {
  const newSkin = JSON.parse(JSON.stringify(skin)) as SkinDescription;

  switch (modification.type) {
    case "recolor":
      return applyRecolor(newSkin, modification);
    case "change_pattern":
      return applyPatternChange(newSkin, modification);
    case "change_hair":
      return applyHairChange(newSkin, modification);
    case "change_style":
      return applyStyleChange(newSkin, modification);
    case "add_accessory":
    case "remove_accessory":
      return applyAccessoryChange(newSkin, modification);
    case "full_redesign":
      // For full redesign, the changes should contain a complete new description
      if (modification.changes.skin_description) {
        return modification.changes.skin_description as SkinDescription;
      }
      return newSkin;
    default:
      return newSkin;
  }
}

function applyRecolor(skin: SkinDescription, mod: SkinModification): SkinDescription {
  const { target } = mod;
  const color = mod.changes.color as string;
  const secondaryColor = mod.changes.secondary_color as string | undefined;

  if (!target || !color) return skin;

  // Target can be "body.front", "right_arm", "head", "shirt", "pants", "shoes", etc
  const mapping = resolveTarget(target);

  for (const { part, faces } of mapping) {
    if (skin.base[part]) {
      for (const face of faces) {
        skin.base[part][face] = {
          ...skin.base[part][face],
          primary: color,
          ...(secondaryColor ? { secondary: secondaryColor } : {}),
        };
      }
    }
  }

  return skin;
}

function applyPatternChange(skin: SkinDescription, mod: SkinModification): SkinDescription {
  const { target } = mod;
  const pattern = mod.changes.pattern as FaceColors["pattern"];
  const secondaryColor = mod.changes.secondary_color as string | undefined;

  if (!target || !pattern) return skin;

  const mapping = resolveTarget(target);

  for (const { part, faces } of mapping) {
    if (skin.base[part]) {
      for (const face of faces) {
        skin.base[part][face] = {
          ...skin.base[part][face],
          pattern,
          ...(secondaryColor ? { secondary: secondaryColor } : {}),
        };
      }
    }
  }

  return skin;
}

function applyHairChange(skin: SkinDescription, mod: SkinModification): SkinDescription {
  if (mod.changes.hair_color) {
    skin.head_details.hair_color = mod.changes.hair_color as string;
  }
  if (mod.changes.hair_style) {
    skin.head_details.hair_style = mod.changes.hair_style as typeof skin.head_details.hair_style;
  }
  return skin;
}

function applyStyleChange(skin: SkinDescription, mod: SkinModification): SkinDescription {
  if (mod.changes.style) {
    skin.style = mod.changes.style as typeof skin.style;
  }
  if (mod.changes.eye_color) {
    skin.head_details.eye_color = mod.changes.eye_color as string;
  }
  if (mod.changes.skin_tone) {
    skin.head_details.skin_tone = mod.changes.skin_tone as string;
  }
  return skin;
}

function applyAccessoryChange(skin: SkinDescription, mod: SkinModification): SkinDescription {
  if (mod.type === "add_accessory") {
    // Add overlay data for the accessory
    if (!skin.overlay) skin.overlay = {};
    const target = mod.target || "head";
    const part = target as BodyPartName;
    const color = (mod.changes.color as string) || "#FFFFFF";

    if (!skin.overlay[part]) {
      skin.overlay[part] = {};
    }

    const faces = (mod.changes.faces as FaceName[]) || ["front", "left", "right", "back", "top"];
    for (const face of faces) {
      skin.overlay[part]![face] = { primary: color };
    }
  } else {
    // Remove overlay for target
    if (skin.overlay) {
      const target = mod.target || "head";
      delete skin.overlay[target as BodyPartName];
    }
  }
  return skin;
}

interface TargetMapping {
  part: BodyPartName;
  faces: FaceName[];
}

const ALL_FACES: FaceName[] = ["top", "bottom", "front", "back", "left", "right"];

function resolveTarget(target: string): TargetMapping[] {
  // Semantic targets
  switch (target.toLowerCase()) {
    case "shirt":
    case "torso":
      return [
        { part: "body", faces: ALL_FACES },
        { part: "right_arm", faces: ["top", "front", "back", "left", "right"] },
        { part: "left_arm", faces: ["top", "front", "back", "left", "right"] },
      ];
    case "pants":
    case "trousers":
      return [
        { part: "right_leg", faces: ["top", "front", "back", "left", "right"] },
        { part: "left_leg", faces: ["top", "front", "back", "left", "right"] },
      ];
    case "shoes":
    case "boots":
    case "feet":
      return [
        { part: "right_leg", faces: ["bottom"] },
        { part: "left_leg", faces: ["bottom"] },
      ];
    case "skin":
    case "skin_tone":
      return [
        { part: "head", faces: ["front", "left", "right", "bottom"] },
        { part: "right_arm", faces: ["bottom"] },
        { part: "left_arm", faces: ["bottom"] },
      ];
    default:
      break;
  }

  // Direct part.face format
  if (target.includes(".")) {
    const [part, face] = target.split(".") as [BodyPartName, FaceName];
    return [{ part, faces: [face] }];
  }

  // Just a body part name
  const validParts: BodyPartName[] = ["head", "body", "right_arm", "left_arm", "right_leg", "left_leg"];
  if (validParts.includes(target as BodyPartName)) {
    return [{ part: target as BodyPartName, faces: ALL_FACES }];
  }

  return [];
}
