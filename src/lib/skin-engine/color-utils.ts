export interface RGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

export function hexToRgba(hex: string, alpha: number = 255): RGBA {
  const cleanHex = hex.replace("#", "");
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return { r, g, b, a: alpha };
}

export function rgbaToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}

export function darken(hex: string, amount: number): string {
  const { r, g, b } = hexToRgba(hex);
  const factor = 1 - amount;
  return rgbaToHex(
    Math.round(r * factor),
    Math.round(g * factor),
    Math.round(b * factor)
  );
}

export function lighten(hex: string, amount: number): string {
  const { r, g, b } = hexToRgba(hex);
  return rgbaToHex(
    Math.min(255, Math.round(r + (255 - r) * amount)),
    Math.min(255, Math.round(g + (255 - g) * amount)),
    Math.min(255, Math.round(b + (255 - b) * amount))
  );
}

export function generateShadingPalette(baseHex: string): {
  highlight: string;
  base: string;
  shadow: string;
  deepShadow: string;
} {
  return {
    highlight: lighten(baseHex, 0.15),
    base: baseHex,
    shadow: darken(baseHex, 0.15),
    deepShadow: darken(baseHex, 0.3),
  };
}

export function blendColors(bg: RGBA, fg: RGBA): RGBA {
  const alpha = fg.a / 255;
  const invAlpha = 1 - alpha;
  return {
    r: Math.round(fg.r * alpha + bg.r * invAlpha),
    g: Math.round(fg.g * alpha + bg.g * invAlpha),
    b: Math.round(fg.b * alpha + bg.b * invAlpha),
    a: Math.min(255, bg.a + fg.a),
  };
}

// Minecraft-style palette for common skin tones
export const SKIN_TONES = {
  light: "#FFDBAC",
  medium_light: "#F1C27D",
  medium: "#E0AC69",
  medium_dark: "#C68642",
  dark: "#8D5524",
  very_dark: "#5C3317",
} as const;

// Common Minecraft clothing colors
export const MC_COLORS = {
  white: "#FFFFFF",
  light_gray: "#C0C0C0",
  gray: "#808080",
  dark_gray: "#404040",
  black: "#1A1A1A",
  red: "#CC3333",
  dark_red: "#8B0000",
  orange: "#FF8C00",
  yellow: "#FFD700",
  green: "#33CC33",
  dark_green: "#006400",
  cyan: "#00CED1",
  blue: "#3366CC",
  dark_blue: "#191970",
  purple: "#9B30FF",
  magenta: "#FF00FF",
  pink: "#FFB6C1",
  brown: "#8B4513",
} as const;
