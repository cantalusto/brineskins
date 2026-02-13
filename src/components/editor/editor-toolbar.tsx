"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import { Paintbrush, Eraser, PaintBucket, Pipette, Grid3X3 } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { EditorTool } from "@/types/editor";

const tools: { id: EditorTool; icon: React.ReactNode; label: string }[] = [
  { id: "brush", icon: <Paintbrush className="h-4 w-4" />, label: "Brush" },
  { id: "eraser", icon: <Eraser className="h-4 w-4" />, label: "Eraser" },
  { id: "fill", icon: <PaintBucket className="h-4 w-4" />, label: "Fill" },
  { id: "eyedropper", icon: <Pipette className="h-4 w-4" />, label: "Pick Color" },
];

export function EditorToolbar() {
  const { activeTool, setActiveTool, showGrid, setShowGrid, zoom, setZoom } =
    useEditorStore();

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground uppercase">
          Tools
        </p>
        <div className="grid grid-cols-2 gap-1">
          {tools.map((tool) => (
            <Button
              key={tool.id}
              variant={activeTool === tool.id ? "default" : "outline"}
              size="sm"
              className={cn("gap-1.5 justify-start", activeTool === tool.id && "shadow-sm")}
              onClick={() => setActiveTool(tool.id)}
            >
              {tool.icon}
              {tool.label}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground uppercase">
          View
        </p>
        <div className="space-y-2">
          <Button
            variant={showGrid ? "default" : "outline"}
            size="sm"
            className="w-full gap-1.5 justify-start"
            onClick={() => setShowGrid(!showGrid)}
          >
            <Grid3X3 className="h-4 w-4" />
            Grid
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setZoom(zoom - 1)}
              disabled={zoom <= 1}
            >
              -
            </Button>
            <span className="text-xs font-medium w-12 text-center">
              {zoom}x
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setZoom(zoom + 1)}
              disabled={zoom >= 20}
            >
              +
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
