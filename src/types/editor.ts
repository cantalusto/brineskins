export type EditorTool = "brush" | "eraser" | "fill" | "eyedropper";

export interface EditorState {
  activeTool: EditorTool;
  activeColor: string;
  activeLayer: "base" | "overlay";
  zoom: number;
  showGrid: boolean;
  selectedBodyPart: string | null;
}

export interface HistoryEntry {
  imageData: ImageData;
  label: string;
  timestamp: number;
}
