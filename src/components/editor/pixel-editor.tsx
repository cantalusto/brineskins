"use client";

import { EditorCanvas } from "./editor-canvas";
import { EditorToolbar } from "./editor-toolbar";
import { ColorPalette } from "./color-palette";
import { LayerPanel } from "./layer-panel";
import { BodyPartSelector } from "./body-part-selector";
import { HistoryControls } from "./history-controls";

export function PixelEditor() {
  return (
    <div className="flex gap-4">
      {/* Left sidebar - Tools */}
      <div className="w-48 shrink-0 space-y-4 rounded-lg border border-border bg-white p-3">
        <EditorToolbar />
        <ColorPalette />
        <LayerPanel />
        <BodyPartSelector />
      </div>

      {/* Canvas */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between">
          <HistoryControls />
          <p className="text-xs text-muted-foreground">64 x 64 px</p>
        </div>
        <div className="flex items-center justify-center overflow-auto rounded-lg bg-muted/30 p-4">
          <EditorCanvas />
        </div>
      </div>
    </div>
  );
}
