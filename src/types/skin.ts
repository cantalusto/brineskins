export type ModelType = "steve" | "alex";
export type SourceType = "photo" | "text" | "manual" | "remix";
export type StyleType = "pixel-art" | "cartoon" | "realistic";

export interface SkinRecord {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  model_type: ModelType;
  skin_data: SkinDescription | null;
  image_path: string | null;
  source_type: SourceType;
  is_public: boolean;
  tags: string[];
  likes_count: number;
  downloads_count: number;
  created_at: string;
  updated_at: string;
}

export interface SkinColor {
  hex: string;
  r: number;
  g: number;
  b: number;
  a: number;
}

export type BodyPartName = "head" | "body" | "right_arm" | "left_arm" | "right_leg" | "left_leg";
export type FaceName = "top" | "bottom" | "front" | "back" | "left" | "right";
export type LayerName = "base" | "overlay";

export interface FaceColors {
  primary: string;
  secondary?: string;
  pattern?: "solid" | "striped_h" | "striped_v" | "checkered" | "gradient_v" | "gradient_h";
}

export interface BodyPartDescription {
  top: FaceColors;
  bottom: FaceColors;
  front: FaceColors;
  back: FaceColors;
  left: FaceColors;
  right: FaceColors;
}

export interface HeadDetails {
  hair_color: string;
  hair_style: "short" | "medium" | "long" | "bald" | "mohawk" | "ponytail";
  eye_color: string;
  skin_tone: string;
  has_beard: boolean;
  beard_color?: string;
  mouth_style: "smile" | "neutral" | "open";
}

export interface OverlayDescription {
  head?: Partial<BodyPartDescription>;
  body?: Partial<BodyPartDescription>;
  right_arm?: Partial<BodyPartDescription>;
  left_arm?: Partial<BodyPartDescription>;
  right_leg?: Partial<BodyPartDescription>;
  left_leg?: Partial<BodyPartDescription>;
}

export interface SkinDescription {
  model_type: ModelType;
  style: StyleType;
  head_details: HeadDetails;
  base: {
    head: BodyPartDescription;
    body: BodyPartDescription;
    right_arm: BodyPartDescription;
    left_arm: BodyPartDescription;
    right_leg: BodyPartDescription;
    left_leg: BodyPartDescription;
  };
  overlay?: OverlayDescription;
  metadata?: {
    prompt?: string;
    source_image?: string;
    character_description?: string;
  };
}
