"use client";

import { useParams } from "next/navigation";
import { useEditor } from "@/hooks/use-editor";
import { useSkinStore } from "@/stores/skin-store";
import { PixelEditor } from "@/components/editor/pixel-editor";
import { ChatPanel } from "@/components/chat/chat-panel";
import { Button } from "@/components/ui/button";
import { Download, Save } from "lucide-react";
import { downloadDataUrl } from "@/lib/utils/image";
import { toast } from "sonner";
import dynamic from "next/dynamic";

const SkinViewer3D = dynamic(
  () =>
    import("@/components/skin-viewer/skin-viewer-3d").then(
      (m) => m.SkinViewer3D
    ),
  { ssr: false }
);

export default function EditorPage() {
  const params = useParams();
  const skinId = params.skinId as string;
  useEditor(skinId);
  const { skinDataUrl, skinDescription } = useSkinStore();

  const handleDownload = () => {
    if (!skinDataUrl) {
      toast.error("No skin to download");
      return;
    }
    downloadDataUrl(skinDataUrl, `minecraft-skin-${skinId}.png`);
    toast.success("Skin downloaded!");
  };

  const handleSave = async () => {
    if (!skinDataUrl || skinId === "new") {
      toast.info("Create the skin first via Generate page");
      return;
    }

    try {
      const res = await fetch(`/api/skins/${skinId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skin_data: skinDescription,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Skin saved!");
      } else {
        throw new Error(data.error);
      }
    } catch {
      toast.error("Failed to save skin");
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <h1 className="text-sm font-medium">Skin Editor</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSave} className="gap-1.5">
            <Save className="h-4 w-4" />
            Save
          </Button>
          <Button size="sm" onClick={handleDownload} className="gap-1.5">
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      {/* Main content - 3 column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Pixel Editor */}
        <div className="flex-1 overflow-auto p-4">
          <PixelEditor />
        </div>

        {/* Center: 3D Preview */}
        <div className="w-72 shrink-0 border-x border-border bg-muted/20 flex flex-col items-center justify-center p-4">
          <p className="mb-3 text-xs font-medium text-muted-foreground uppercase">
            3D Preview
          </p>
          <div className="rounded-xl border border-border bg-white p-2">
            <SkinViewer3D
              skinUrl={skinDataUrl}
              width={240}
              height={320}
              animation="idle"
            />
          </div>
        </div>

        {/* Right: Chat */}
        <div className="w-80 shrink-0">
          <ChatPanel />
        </div>
      </div>
    </div>
  );
}
