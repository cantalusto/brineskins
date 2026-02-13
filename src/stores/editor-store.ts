import { create } from "zustand";
import type { EditorTool } from "@/types/editor";

interface EditorStore {
  activeTool: EditorTool;
  activeColor: string;
  activeLayer: "base" | "overlay";
  zoom: number;
  showGrid: boolean;
  selectedBodyPart: string | null;
  isPanning: boolean;

  undoStack: ImageData[];
  redoStack: ImageData[];
  currentImageData: ImageData | null;

  setActiveTool: (tool: EditorTool) => void;
  setActiveColor: (color: string) => void;
  setActiveLayer: (layer: "base" | "overlay") => void;
  setZoom: (zoom: number) => void;
  setShowGrid: (show: boolean) => void;
  setSelectedBodyPart: (part: string | null) => void;
  setIsPanning: (panning: boolean) => void;

  setCurrentImageData: (data: ImageData) => void;
  pushToHistory: (data: ImageData) => void;
  undo: () => ImageData | null;
  redo: () => ImageData | null;
  clearHistory: () => void;
}

const MAX_HISTORY = 30;

export const useEditorStore = create<EditorStore>((set, get) => ({
  activeTool: "brush",
  activeColor: "#000000",
  activeLayer: "base",
  zoom: 10,
  showGrid: true,
  selectedBodyPart: null,
  isPanning: false,

  undoStack: [],
  redoStack: [],
  currentImageData: null,

  setActiveTool: (tool) => set({ activeTool: tool }),
  setActiveColor: (color) => set({ activeColor: color }),
  setActiveLayer: (layer) => set({ activeLayer: layer }),
  setZoom: (zoom) => set({ zoom: Math.max(1, Math.min(20, zoom)) }),
  setShowGrid: (show) => set({ showGrid: show }),
  setSelectedBodyPart: (part) => set({ selectedBodyPart: part }),
  setIsPanning: (panning) => set({ isPanning: panning }),

  setCurrentImageData: (data) => set({ currentImageData: data }),

  pushToHistory: (data) => {
    const { undoStack } = get();
    const cloned = new ImageData(
      new Uint8ClampedArray(data.data),
      data.width,
      data.height
    );
    const newStack = [...undoStack, cloned];
    if (newStack.length > MAX_HISTORY) {
      newStack.shift();
    }
    set({ undoStack: newStack, redoStack: [] });
  },

  undo: () => {
    const { undoStack, redoStack, currentImageData } = get();
    if (undoStack.length === 0) return null;

    const newUndo = [...undoStack];
    const previous = newUndo.pop()!;

    const newRedo = currentImageData
      ? [
          ...redoStack,
          new ImageData(
            new Uint8ClampedArray(currentImageData.data),
            currentImageData.width,
            currentImageData.height
          ),
        ]
      : redoStack;

    set({ undoStack: newUndo, redoStack: newRedo, currentImageData: previous });
    return previous;
  },

  redo: () => {
    const { undoStack, redoStack, currentImageData } = get();
    if (redoStack.length === 0) return null;

    const newRedo = [...redoStack];
    const next = newRedo.pop()!;

    const newUndo = currentImageData
      ? [
          ...undoStack,
          new ImageData(
            new Uint8ClampedArray(currentImageData.data),
            currentImageData.width,
            currentImageData.height
          ),
        ]
      : undoStack;

    set({ undoStack: newUndo, redoStack: newRedo, currentImageData: next });
    return next;
  },

  clearHistory: () => set({ undoStack: [], redoStack: [] }),
}));
