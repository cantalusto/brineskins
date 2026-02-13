"use client";

import { useEffect, useRef } from "react";
import { SkinViewer, WalkingAnimation, IdleAnimation } from "skinview3d";

interface SkinViewer3DProps {
  skinUrl: string | null;
  width?: number;
  height?: number;
  animation?: "walk" | "idle" | "none";
  className?: string;
}

export function SkinViewer3D({
  skinUrl,
  width = 300,
  height = 400,
  animation = "idle",
  className,
}: SkinViewer3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewerRef = useRef<SkinViewer | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const viewer = new SkinViewer({
      canvas: canvasRef.current,
      width,
      height,
      skin: skinUrl || undefined,
    });

    viewer.fov = 20;
    viewer.zoom = 0.9;
    viewer.autoRotate = true;
    viewer.autoRotateSpeed = 0.5;

    if (animation === "walk") {
      viewer.animation = new WalkingAnimation();
      viewer.animation.speed = 0.6;
    } else if (animation === "idle") {
      viewer.animation = new IdleAnimation();
      viewer.animation.speed = 0.5;
    }

    viewerRef.current = viewer;

    return () => {
      viewer.dispose();
      viewerRef.current = null;
    };
  }, [width, height, animation]);

  // Update skin when URL changes
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !skinUrl) return;

    viewer.loadSkin(skinUrl).catch(console.error);
  }, [skinUrl]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width, height }}
    />
  );
}
