"use client";

import { useSkinStore } from "@/stores/skin-store";

export function useSkinViewer() {
  const { skinDataUrl, skinDescription, modelType, isLoading } = useSkinStore();

  return {
    skinDataUrl,
    skinDescription,
    modelType,
    isLoading,
  };
}
