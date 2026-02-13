"use client";

import { useEffect } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { useSkinStore } from "@/stores/skin-store";
import { buildSkin, skinToDataUrl } from "@/lib/skin-engine/skin-builder";
import { createDefaultSkinDescription } from "@/lib/skin-engine/skin-builder";
import { dataUrlToImageData } from "@/lib/utils/image";

export function useEditor(skinId: string) {
  const { setCurrentImageData, clearHistory } = useEditorStore();
  const { skinDescription, skinDataUrl, setSkinDescription, setSkinDataUrl } =
    useSkinStore();

  // Initialize editor with skin data
  useEffect(() => {
    const init = async () => {
      if (skinDataUrl) {
        // Load existing skin from data URL
        const imageData = await dataUrlToImageData(skinDataUrl);
        setCurrentImageData(imageData);
        clearHistory();
      } else if (skinDescription) {
        // Build from description
        const imageData = buildSkin(skinDescription);
        setCurrentImageData(imageData);
        setSkinDataUrl(skinToDataUrl(imageData));
        clearHistory();
      } else {
        // Create default skin
        const desc = createDefaultSkinDescription();
        setSkinDescription(desc);
        const imageData = buildSkin(desc);
        setCurrentImageData(imageData);
        setSkinDataUrl(skinToDataUrl(imageData));
        clearHistory();
      }
    };

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skinId]);

  return { skinDescription, skinDataUrl };
}
