"use client";

import { useEditorStore } from "@/stores/editor-store";
import { cn } from "@/lib/utils/cn";

const PRESET_COLORS = [
  "#FFFFFF", "#C0C0C0", "#808080", "#404040", "#1A1A1A", "#000000",
  "#FF0000", "#CC3333", "#8B0000", "#FF8C00", "#FFD700", "#FFFF00",
  "#33CC33", "#006400", "#00CED1", "#3366CC", "#191970", "#0000FF",
  "#9B30FF", "#FF00FF", "#FFB6C1", "#8B4513", "#FFDBAC", "#E0AC69",
  "#C68642", "#8D5524", "#5C3317", "#F1C27D",
];

export function ColorPalette() {
  const { activeColor, setActiveColor } = useEditorStore();

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-muted-foreground uppercase">
        Color
      </p>

      {/* Current color + picker */}
      <div className="flex items-center gap-3">
        <div
          className="h-10 w-10 rounded-lg border-2 border-border shadow-inner"
          style={{ backgroundColor: activeColor }}
        />
        <input
          type="color"
          value={activeColor}
          onChange={(e) => setActiveColor(e.target.value)}
          className="h-10 w-10 cursor-pointer rounded border-0 bg-transparent p-0"
        />
      </div>

      {/* Preset colors */}
      <div className="grid grid-cols-7 gap-1">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            className={cn(
              "h-6 w-6 rounded border transition-transform hover:scale-110",
              activeColor === color ? "border-foreground ring-1 ring-foreground" : "border-border"
            )}
            style={{ backgroundColor: color }}
            onClick={() => setActiveColor(color)}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}
