"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { useSkinStore } from "@/stores/skin-store";
import { brushDraw, brushLine } from "@/lib/canvas/tools/brush";
import { eraserDraw, eraserLine } from "@/lib/canvas/tools/eraser";
import { floodFill } from "@/lib/canvas/tools/fill";
import { eyedropperPick } from "@/lib/canvas/tools/eyedropper";
import { cloneImageData } from "@/lib/skin-engine/pixel-utils";
import { skinToDataUrl } from "@/lib/skin-engine/skin-builder";

export function EditorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    activeTool,
    activeColor,
    zoom,
    showGrid,
    currentImageData,
    setCurrentImageData,
    pushToHistory,
    setActiveColor,
    setActiveTool,
  } = useEditorStore();
  const { setSkinDataUrl } = useSkinStore();

  const [isDrawing, setIsDrawing] = useState(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const displayWidth = 64 * zoom;
  const displayHeight = 64 * zoom;

  // Render the current image data to canvas
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !currentImageData) return;

    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, displayWidth, displayHeight);

    // Draw checkerboard background
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#f0f0f0" : "#e0e0e0";
        ctx.fillRect(x * zoom, y * zoom, zoom, zoom);
      }
    }

    // Draw skin
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = 64;
    tempCanvas.height = 64;
    const tempCtx = tempCanvas.getContext("2d")!;
    tempCtx.putImageData(currentImageData, 0, 0);
    ctx.drawImage(tempCanvas, 0, 0, displayWidth, displayHeight);

    // Draw grid
    if (showGrid && zoom >= 4) {
      ctx.strokeStyle = "rgba(0, 0, 0, 0.1)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= 64; x++) {
        ctx.beginPath();
        ctx.moveTo(x * zoom + 0.5, 0);
        ctx.lineTo(x * zoom + 0.5, displayHeight);
        ctx.stroke();
      }
      for (let y = 0; y <= 64; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * zoom + 0.5);
        ctx.lineTo(displayWidth, y * zoom + 0.5);
        ctx.stroke();
      }
    }
  }, [currentImageData, zoom, showGrid, displayWidth, displayHeight]);

  useEffect(() => {
    render();
  }, [render]);

  const getPixelCoords = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = displayWidth / rect.width;
    const scaleY = displayHeight / rect.height;
    const x = Math.floor(((e.clientX - rect.left) * scaleX) / zoom);
    const y = Math.floor(((e.clientY - rect.top) * scaleY) / zoom);
    if (x < 0 || x >= 64 || y < 0 || y >= 64) return null;
    return { x, y };
  };

  const applyTool = useCallback(
    (x: number, y: number) => {
      if (!currentImageData) return;

      switch (activeTool) {
        case "brush":
          brushDraw(currentImageData, x, y, activeColor);
          break;
        case "eraser":
          eraserDraw(currentImageData, x, y);
          break;
        case "fill":
          floodFill(currentImageData, x, y, activeColor);
          break;
        case "eyedropper": {
          const color = eyedropperPick(currentImageData, x, y);
          setActiveColor(color);
          setActiveTool("brush");
          break;
        }
      }

      setCurrentImageData(currentImageData);
      setSkinDataUrl(skinToDataUrl(currentImageData));
      render();
    },
    [currentImageData, activeTool, activeColor, setCurrentImageData, setSkinDataUrl, render, setActiveColor, setActiveTool]
  );

  const handleMouseDown = (e: React.MouseEvent) => {
    const pos = getPixelCoords(e);
    if (!pos || !currentImageData) return;

    // Save state for undo
    pushToHistory(cloneImageData(currentImageData));

    setIsDrawing(true);
    lastPosRef.current = pos;
    applyTool(pos.x, pos.y);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing || !currentImageData) return;
    const pos = getPixelCoords(e);
    if (!pos) return;

    const last = lastPosRef.current;
    if (last && (activeTool === "brush" || activeTool === "eraser")) {
      if (activeTool === "brush") {
        brushLine(currentImageData, last.x, last.y, pos.x, pos.y, activeColor);
      } else {
        eraserLine(currentImageData, last.x, last.y, pos.x, pos.y);
      }
      setCurrentImageData(currentImageData);
      setSkinDataUrl(skinToDataUrl(currentImageData));
      render();
    }

    lastPosRef.current = pos;
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
    lastPosRef.current = null;
  };

  return (
    <div className="overflow-auto rounded-lg border border-border bg-white">
      <canvas
        ref={canvasRef}
        width={displayWidth}
        height={displayHeight}
        style={{
          width: displayWidth,
          height: displayHeight,
          cursor:
            activeTool === "eyedropper"
              ? "crosshair"
              : activeTool === "fill"
              ? "cell"
              : "default",
        }}
        className="pixelated"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />
    </div>
  );
}
