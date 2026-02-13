export function canvasToSkinCoords(
  canvasX: number,
  canvasY: number,
  zoom: number
): { x: number; y: number } {
  return {
    x: Math.floor(canvasX / zoom),
    y: Math.floor(canvasY / zoom),
  };
}

export function skinToCanvasCoords(
  skinX: number,
  skinY: number,
  zoom: number
): { x: number; y: number } {
  return {
    x: skinX * zoom,
    y: skinY * zoom,
  };
}

export function clampZoom(zoom: number): number {
  return Math.max(1, Math.min(20, zoom));
}
