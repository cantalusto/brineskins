import { create } from "zustand";
import type { SkinDescription, ModelType } from "@/types/skin";

interface SkinStore {
  skinDataUrl: string | null;
  skinDescription: SkinDescription | null;
  modelType: ModelType;
  isLoading: boolean;

  setSkinDataUrl: (url: string | null) => void;
  setSkinDescription: (desc: SkinDescription | null) => void;
  setModelType: (type: ModelType) => void;
  setIsLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useSkinStore = create<SkinStore>((set) => ({
  skinDataUrl: null,
  skinDescription: null,
  modelType: "steve",
  isLoading: false,

  setSkinDataUrl: (url) => set({ skinDataUrl: url }),
  setSkinDescription: (desc) => set({ skinDescription: desc }),
  setModelType: (type) => set({ modelType: type }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  reset: () =>
    set({
      skinDataUrl: null,
      skinDescription: null,
      modelType: "steve",
      isLoading: false,
    }),
}));
