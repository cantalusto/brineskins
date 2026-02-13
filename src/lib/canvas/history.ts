import { cloneImageData } from "@/lib/skin-engine/pixel-utils";

export class HistoryManager {
  private undoStack: ImageData[] = [];
  private redoStack: ImageData[] = [];
  private maxSize: number;

  constructor(maxSize: number = 30) {
    this.maxSize = maxSize;
  }

  push(imageData: ImageData): void {
    this.undoStack.push(cloneImageData(imageData));
    if (this.undoStack.length > this.maxSize) {
      this.undoStack.shift();
    }
    this.redoStack = [];
  }

  undo(current: ImageData): ImageData | null {
    if (this.undoStack.length === 0) return null;
    this.redoStack.push(cloneImageData(current));
    return this.undoStack.pop()!;
  }

  redo(current: ImageData): ImageData | null {
    if (this.redoStack.length === 0) return null;
    this.undoStack.push(cloneImageData(current));
    return this.redoStack.pop()!;
  }

  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
  }
}
