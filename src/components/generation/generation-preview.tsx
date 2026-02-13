"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Download, Edit3, RotateCcw } from "lucide-react";
import { useSkinStore } from "@/stores/skin-store";
import { buildSkin, skinToDataUrl } from "@/lib/skin-engine/skin-builder";
import { downloadDataUrl } from "@/lib/utils/image";
import type { SkinDescription } from "@/types/skin";
import dynamic from "next/dynamic";

const SkinViewer3D = dynamic(
  () => import("@/components/skin-viewer/skin-viewer-3d").then((m) => m.SkinViewer3D),
  { ssr: false }
);

interface GenerationPreviewProps {
  skinDescription: SkinDescription | null;
  isLoading: boolean;
  onEdit: () => void;
  onRegenerate: () => void;
}

export function GenerationPreview({
  skinDescription,
  isLoading,
  onEdit,
  onRegenerate,
}: GenerationPreviewProps) {
  const { setSkinDataUrl, setSkinDescription } = useSkinStore();
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!skinDescription) {
      setDataUrl(null);
      return;
    }
    try {
      const imageData = buildSkin(skinDescription);
      const url = skinToDataUrl(imageData);
      setDataUrl(url);
      setSkinDataUrl(url);
      setSkinDescription(skinDescription);
    } catch (err) {
      console.error("Failed to build skin:", err);
    }
  }, [skinDescription, setSkinDataUrl, setSkinDescription]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-border bg-muted/30 p-12">
        <Spinner className="h-8 w-8" />
        <p className="text-sm text-muted-foreground">Generating your skin...</p>
      </div>
    );
  }

  if (!skinDescription || !dataUrl) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-muted/30 p-12">
        <p className="text-muted-foreground">Your skin preview will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="flex items-center justify-center p-4" style={{ minHeight: 300 }}>
          <SkinViewer3D skinUrl={dataUrl} width={280} height={280} />
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={onEdit} className="flex-1 gap-2">
          <Edit3 className="h-4 w-4" />
          Edit Skin
        </Button>
        <Button
          variant="outline"
          onClick={() => downloadDataUrl(dataUrl, "minecraft-skin.png")}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Download
        </Button>
        <Button variant="outline" size="icon" onClick={onRegenerate}>
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
