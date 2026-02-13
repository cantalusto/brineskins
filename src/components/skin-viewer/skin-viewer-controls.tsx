"use client";

import { Button } from "@/components/ui/button";
import { RotateCcw, Pause, Play } from "lucide-react";
import { useState } from "react";

interface SkinViewerControlsProps {
  onReset?: () => void;
}

export function SkinViewerControls({ onReset }: SkinViewerControlsProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => setIsPaused(!isPaused)}
        title={isPaused ? "Play animation" : "Pause animation"}
      >
        {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={onReset}
        title="Reset camera"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
}
