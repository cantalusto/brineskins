"use client";

import { useEditorStore } from "@/stores/editor-store";
import { useSkinStore } from "@/stores/skin-store";
import { Button } from "@/components/ui/button";
import { Undo2, Redo2 } from "lucide-react";
import { skinToDataUrl } from "@/lib/skin-engine/skin-builder";

export function HistoryControls() {
  const { undoStack, redoStack, undo, redo, setCurrentImageData } =
    useEditorStore();
  const { setSkinDataUrl } = useSkinStore();

  const handleUndo = () => {
    const data = undo();
    if (data) {
      setCurrentImageData(data);
      setSkinDataUrl(skinToDataUrl(data));
    }
  };

  const handleRedo = () => {
    const data = redo();
    if (data) {
      setCurrentImageData(data);
      setSkinDataUrl(skinToDataUrl(data));
    }
  };

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="outline"
        size="sm"
        onClick={handleUndo}
        disabled={undoStack.length === 0}
        className="gap-1"
      >
        <Undo2 className="h-4 w-4" />
        Undo
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={handleRedo}
        disabled={redoStack.length === 0}
        className="gap-1"
      >
        <Redo2 className="h-4 w-4" />
        Redo
      </Button>
    </div>
  );
}
