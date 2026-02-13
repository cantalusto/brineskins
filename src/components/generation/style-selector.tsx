"use client";

import { cn } from "@/lib/utils/cn";
import type { StyleType, ModelType } from "@/types/skin";

interface StyleSelectorProps {
  style: StyleType;
  onStyleChange: (style: StyleType) => void;
  modelType: ModelType;
  onModelTypeChange: (type: ModelType) => void;
}

const styles: { value: StyleType; label: string; desc: string }[] = [
  { value: "pixel-art", label: "Pixel Art", desc: "Classic Minecraft style" },
  { value: "cartoon", label: "Cartoon", desc: "Fun and colorful" },
  { value: "realistic", label: "Realistic", desc: "Detailed and natural" },
];

const models: { value: ModelType; label: string; desc: string }[] = [
  { value: "steve", label: "Steve", desc: "4px wide arms" },
  { value: "alex", label: "Alex", desc: "3px wide arms" },
];

export function StyleSelector({
  style,
  onStyleChange,
  modelType,
  onModelTypeChange,
}: StyleSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium mb-2 block">Art Style</label>
        <div className="grid grid-cols-3 gap-2">
          {styles.map((s) => (
            <button
              key={s.value}
              onClick={() => onStyleChange(s.value)}
              className={cn(
                "rounded-xl border p-4 text-left transition-all",
                style === s.value
                  ? "border-primary bg-primary/10 ring-1 ring-primary"
                  : "border-white/5 bg-white/5 hover:border-white/20 hover:bg-white/10"
              )}
            >
              <p className={cn("text-sm font-bold", style === s.value ? "text-primary" : "text-white")}>{s.label}</p>
              <p className="text-xs text-muted-foreground">{s.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-mono text-primary uppercase tracking-widest mb-3 block">Model Type</label>
        <div className="grid grid-cols-2 gap-3">
          {models.map((m) => (
            <button
              key={m.value}
              onClick={() => onModelTypeChange(m.value)}
              className={cn(
                "rounded-xl border p-4 text-left transition-all",
                modelType === m.value
                  ? "border-primary bg-primary/10 ring-1 ring-primary"
                  : "border-white/5 bg-white/5 hover:border-white/20 hover:bg-white/10"
              )}
            >
              <p className={cn("text-sm font-bold", modelType === m.value ? "text-primary" : "text-white")}>{m.label}</p>
              <p className="text-xs text-muted-foreground">{m.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
