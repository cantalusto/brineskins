"use client";

import { useEffect, useRef } from "react";

interface SkinFlatViewProps {
  skinUrl: string | null;
  zoom?: number;
  className?: string;
}

export function SkinFlatView({ skinUrl, zoom = 8, className }: SkinFlatViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !skinUrl) return;

    const ctx = canvas.getContext("2d")!;
    const img = new Image();
    img.onload = () => {
      canvas.width = 64 * zoom;
      canvas.height = 64 * zoom;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, 64 * zoom, 64 * zoom);
    };
    img.src = skinUrl;
  }, [skinUrl, zoom]);

  return (
    <canvas
      ref={canvasRef}
      className={`pixelated ${className || ""}`}
      width={64 * zoom}
      height={64 * zoom}
      style={{ width: 64 * zoom, height: 64 * zoom }}
    />
  );
}
