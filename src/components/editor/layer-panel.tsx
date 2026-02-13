"use client";

import { useEditorStore } from "@/stores/editor-store";
import { cn } from "@/lib/utils/cn";
import { Layers } from "lucide-react";

export function LayerPanel() {
  const { activeLayer, setActiveLayer } = useEditorStore();

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground uppercase flex items-center gap-1">
        <Layers className="h-3 w-3" />
        Layer
      </p>
      <div className="flex gap-1 rounded-lg border border-border p-1">
        <button
          onClick={() => setActiveLayer("base")}
          className={cn(
            "flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            activeLayer === "base"
              ? "bg-primary text-white"
              : "hover:bg-muted"
          )}
        >
          Base
        </button>
        <button
          onClick={() => setActiveLayer("overlay")}
          className={cn(
            "flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            activeLayer === "overlay"
              ? "bg-primary text-white"
              : "hover:bg-muted"
          )}
        >
          Overlay
        </button>
      </div>
    </div>
  );
}
