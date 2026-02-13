// Minecraft Skin UV Mapping - All 72 regions for 64x64 skin format
// Each region: [x, y, width, height]
// Base layer parts are opaque, overlay parts support transparency

export type UVRegion = [number, number, number, number];

export interface BodyPartUV {
  top: UVRegion;
  bottom: UVRegion;
  front: UVRegion;
  back: UVRegion;
  left: UVRegion;
  right: UVRegion;
}

// ---- BASE LAYER ----

export const HEAD_BASE: BodyPartUV = {
  right:  [0, 8, 8, 8],
  front:  [8, 8, 8, 8],
  left:   [16, 8, 8, 8],
  back:   [24, 8, 8, 8],
  top:    [8, 0, 8, 8],
  bottom: [16, 0, 8, 8],
};

export const BODY_BASE: BodyPartUV = {
  right:  [16, 20, 4, 12],
  front:  [20, 20, 8, 12],
  left:   [28, 20, 4, 12],
  back:   [32, 20, 8, 12],
  top:    [20, 16, 8, 4],
  bottom: [28, 16, 8, 4],
};

export const RIGHT_ARM_BASE: BodyPartUV = {
  right:  [40, 20, 4, 12],
  front:  [44, 20, 4, 12],  // Steve: 4px wide, Alex: 3px wide
  left:   [48, 20, 4, 12],
  back:   [52, 20, 4, 12],
  top:    [44, 16, 4, 4],
  bottom: [48, 16, 4, 4],
};

// Alex variant (3px wide arms)
export const RIGHT_ARM_BASE_ALEX: BodyPartUV = {
  right:  [40, 20, 4, 12],
  front:  [44, 20, 3, 12],
  left:   [47, 20, 4, 12],
  back:   [51, 20, 3, 12],
  top:    [44, 16, 3, 4],
  bottom: [47, 16, 3, 4],
};

export const LEFT_ARM_BASE: BodyPartUV = {
  right:  [32, 52, 4, 12],
  front:  [36, 52, 4, 12],
  left:   [40, 52, 4, 12],
  back:   [44, 52, 4, 12],
  top:    [36, 48, 4, 4],
  bottom: [40, 48, 4, 4],
};

export const LEFT_ARM_BASE_ALEX: BodyPartUV = {
  right:  [32, 52, 4, 12],
  front:  [36, 52, 3, 12],
  left:   [39, 52, 4, 12],
  back:   [43, 52, 3, 12],
  top:    [36, 48, 3, 4],
  bottom: [39, 48, 3, 4],
};

export const RIGHT_LEG_BASE: BodyPartUV = {
  right:  [0, 20, 4, 12],
  front:  [4, 20, 4, 12],
  left:   [8, 20, 4, 12],
  back:   [12, 20, 4, 12],
  top:    [4, 16, 4, 4],
  bottom: [8, 16, 4, 4],
};

export const LEFT_LEG_BASE: BodyPartUV = {
  right:  [16, 52, 4, 12],
  front:  [20, 52, 4, 12],
  left:   [24, 52, 4, 12],
  back:   [28, 52, 4, 12],
  top:    [20, 48, 4, 4],
  bottom: [24, 48, 4, 4],
};

// ---- OVERLAY LAYER ----

export const HEAD_OVERLAY: BodyPartUV = {
  right:  [32, 8, 8, 8],
  front:  [40, 8, 8, 8],
  left:   [48, 8, 8, 8],
  back:   [56, 8, 8, 8],
  top:    [40, 0, 8, 8],
  bottom: [48, 0, 8, 8],
};

export const BODY_OVERLAY: BodyPartUV = {
  right:  [16, 36, 4, 12],
  front:  [20, 36, 8, 12],
  left:   [28, 36, 4, 12],
  back:   [32, 36, 8, 12],
  top:    [20, 32, 8, 4],
  bottom: [28, 32, 8, 4],
};

export const RIGHT_ARM_OVERLAY: BodyPartUV = {
  right:  [40, 36, 4, 12],
  front:  [44, 36, 4, 12],
  left:   [48, 36, 4, 12],
  back:   [52, 36, 4, 12],
  top:    [44, 32, 4, 4],
  bottom: [48, 32, 4, 4],
};

export const RIGHT_ARM_OVERLAY_ALEX: BodyPartUV = {
  right:  [40, 36, 4, 12],
  front:  [44, 36, 3, 12],
  left:   [47, 36, 4, 12],
  back:   [51, 36, 3, 12],
  top:    [44, 32, 3, 4],
  bottom: [47, 32, 3, 4],
};

export const LEFT_ARM_OVERLAY: BodyPartUV = {
  right:  [48, 52, 4, 12],
  front:  [52, 52, 4, 12],
  left:   [56, 52, 4, 12],
  back:   [60, 52, 4, 12],
  top:    [52, 48, 4, 4],
  bottom: [56, 48, 4, 4],
};

export const LEFT_ARM_OVERLAY_ALEX: BodyPartUV = {
  right:  [48, 52, 4, 12],
  front:  [52, 52, 3, 12],
  left:   [55, 52, 4, 12],
  back:   [59, 52, 3, 12],
  top:    [52, 48, 3, 4],
  bottom: [55, 48, 3, 4],
};

export const RIGHT_LEG_OVERLAY: BodyPartUV = {
  right:  [0, 36, 4, 12],
  front:  [4, 36, 4, 12],
  left:   [8, 36, 4, 12],
  back:   [12, 36, 4, 12],
  top:    [4, 32, 4, 4],
  bottom: [8, 32, 4, 4],
};

export const LEFT_LEG_OVERLAY: BodyPartUV = {
  right:  [0, 52, 4, 12],
  front:  [4, 52, 4, 12],
  left:   [8, 52, 4, 12],
  back:   [12, 52, 4, 12],
  top:    [4, 48, 4, 4],
  bottom: [8, 48, 4, 4],
};

// Helper to get all UV regions for a model type
export function getBaseUVMap(modelType: "steve" | "alex") {
  const isAlex = modelType === "alex";
  return {
    head: HEAD_BASE,
    body: BODY_BASE,
    right_arm: isAlex ? RIGHT_ARM_BASE_ALEX : RIGHT_ARM_BASE,
    left_arm: isAlex ? LEFT_ARM_BASE_ALEX : LEFT_ARM_BASE,
    right_leg: RIGHT_LEG_BASE,
    left_leg: LEFT_LEG_BASE,
  };
}

export function getOverlayUVMap(modelType: "steve" | "alex") {
  const isAlex = modelType === "alex";
  return {
    head: HEAD_OVERLAY,
    body: BODY_OVERLAY,
    right_arm: isAlex ? RIGHT_ARM_OVERLAY_ALEX : RIGHT_ARM_OVERLAY,
    left_arm: isAlex ? LEFT_ARM_OVERLAY_ALEX : LEFT_ARM_OVERLAY,
    right_leg: RIGHT_LEG_OVERLAY,
    left_leg: LEFT_LEG_OVERLAY,
  };
}

export const SKIN_WIDTH = 64;
export const SKIN_HEIGHT = 64;

// Face names for iteration
export const FACE_NAMES = ["top", "bottom", "front", "back", "left", "right"] as const;

// Body part names for iteration
export const BODY_PART_NAMES = ["head", "body", "right_arm", "left_arm", "right_leg", "left_leg"] as const;
